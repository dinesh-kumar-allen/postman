const WEB = '(web)'
const DESKTOP = '(desktop)'
const CORE = '(core)'
const AGENT = '(agent)'

type IVersion = {
    major: number, minor: number, patch: number, update_version: number
}

const calculateVersionForCommit = (commitType: 'FEAT' | 'FIX', version: IVersion) => {
    // to do handle feature major version update
    if (commitType === 'FEAT' && version.update_version <= 1) {
        if (version.update_version === 1) {
            version.minor +=1
            version.patch -= 1
            version.update_version += 1 
        } else {
            version.minor += 1
            version.update_version += 1 
        }
    } else if (commitType === 'FIX' && version.update_version === 0) {
        version.patch += 1
        version.update_version += 1 
    }

    return version

}

const calculateNewVersion = (versions: {
    web: string,
    desktop: string,
    agent: string
}, commits: string[]) => {

    if (commits.length <= 0) {
        return versions
    }

    const newVersion: Record<string, IVersion> = {}
    Object.keys(versions).map((platform) => {
        const [major, minor, patch] = versions[platform].split('.').map(Number)
        newVersion[platform] = {
            major,
            minor,
            patch,
            update_version: 0
        }
    })

    // console.log('newVersion', newVersion)

    commits.map((commit) => {
        const commitType = commit.startsWith('feat') ? 'FEAT' : commit.startsWith('fix') ? 'FIX' : ''

        if (commit.includes(CORE)) {
            // Update all platform version if there is not existing update to it
            Object.keys(newVersion).map(platform => {
                newVersion[platform] = calculateVersionForCommit(commitType, newVersion[platform])
            })
        } else  {
            if (commit.includes(WEB)) {
                newVersion['web'] = calculateVersionForCommit(commitType, newVersion['web'])
            } else if (commit.includes(DESKTOP)) {
                newVersion['desktop'] = calculateVersionForCommit(commitType, newVersion['desktop'])
            } else if (commit.includes(AGENT)) {
                newVersion['agent'] = calculateVersionForCommit(commitType, newVersion['agent'])
            }
        }
    })

    // console.log("Old Version", versions, "New Version", newVersion)

    return Object.keys(newVersion).reduce((prev, cur) => {
        const { major, minor, patch } = newVersion[cur]
        return {
            ...prev,
            [cur]: [major, minor, patch].join('.')
        }
    }, {})


}

const calculateSyncVersion = (versions: Record<string, string>) => {
    const webVersion = versions['web'].split('.').map(Number)
    const desktopVersion = versions['desktop'].split('.').map(Number)
    let winner = ''
    for (let i = 0; i < 3; i++) {
        if (webVersion[i] > desktopVersion[i]) {
           winner = 'web'
           break
        } else if (webVersion[i] < desktopVersion[i]) {
            winner = 'desktop'
            break
        }
    }

    if (winner) {
        versions['web'] = versions[winner]
        versions['desktop'] = versions[winner]
    }

    return versions


}

export {
    calculateNewVersion,
    calculateSyncVersion
}