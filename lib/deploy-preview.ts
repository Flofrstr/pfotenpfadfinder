export const isDeployPreview = process.env.NEXT_PUBLIC_DEPLOY_PREVIEW === 'true'

export const pageRobots = { index: !isDeployPreview, follow: !isDeployPreview }
