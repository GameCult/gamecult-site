import { ComponentChildren } from "preact"
import { htmlToJsx } from "../util/jsx"
import { type FullSlug } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import FolderContent from "./pages/FolderContent"
import AutoIndexFolder from "./AutoIndexFolder"

interface Options {
  fallback: "content" | "folder"
}

const defaultOptions: Options = {
  fallback: "content",
}

export default ((opts?: Partial<Options>) => {
  const options: Options = { ...defaultOptions, ...opts }
  const DefaultFolderContent = FolderContent()
  const BlogFolderContent = AutoIndexFolder({
    rootSlug: "Blog",
    classPrefix: "gamecult-blog",
    hideFrontmatterKey: "hideFromBlogIndex",
    defaultAuthor: "GameCult",
    emptyDescription: "This post exists, which is already more than many ideas manage.",
    showDescriptionIntro: true,
  })

  const GameCultContent: QuartzComponent = (props: QuartzComponentProps) => {
    const { fileData, tree } = props
    const renderSlug = fileData.slug as FullSlug | undefined

    if (options.fallback === "folder") {
      if (renderSlug === ("Blog/index" as FullSlug)) {
        return <BlogFolderContent {...props} />
      }

      if (fileData.frontmatter?.showFolderListing !== false) {
        return <DefaultFolderContent {...props} />
      }
    }

    const baseContent = htmlToJsx(fileData.filePath!, tree) as ComponentChildren
    const classes: string[] = fileData.frontmatter?.cssclasses ?? []
    const articleClass = ["popover-hint", ...classes].join(" ")
    return <article class={articleClass}>{baseContent}</article>
  }

  return GameCultContent
}) satisfies QuartzComponentConstructor<Partial<Options>>
