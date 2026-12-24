/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
// Copied from @docusaurus/theme-live-codeblock 2.4.3 to drop the result
// heading and to add actions to the live editor header: a button that collapses long code, and a link to the
// example in CodeSandbox, read from `codesandbox="<url>"` in the code fence.
import React from 'react'
import clsx from 'clsx'
import useIsBrowser from '@docusaurus/useIsBrowser'
import {LiveProvider, LiveEditor, LiveError, LivePreview} from 'react-live'
import Translate from '@docusaurus/Translate'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import BrowserOnly from '@docusaurus/BrowserOnly'
import {usePrismTheme} from '@docusaurus/theme-common'
import styles from './styles.module.css'

// Code longer than this is collapsed to its first COLLAPSED_LINES lines.
const MAX_LINES = 30
const COLLAPSED_LINES = 20

function Header({children}) {
  return <div className={clsx(styles.playgroundHeader)}>{children}</div>
}
function LivePreviewLoader() {
  // Is it worth improving/translating?
  // eslint-disable-next-line @docusaurus/no-untranslated-text
  return <div>Loading...</div>
}
// The result needs no heading: it is plainly the rendered example.
function Result() {
  return (
    // https://github.com/facebook/docusaurus/issues/5747
    <div className={styles.playgroundPreview}>
      <BrowserOnly fallback={<LivePreviewLoader />}>
        {() => (
          <>
            <LivePreview />
            <LiveError />
          </>
        )}
      </BrowserOnly>
    </div>
  )
}
function ThemedLiveEditor() {
  const isBrowser = useIsBrowser()
  return (
    <LiveEditor
      // We force remount the editor on hydration,
      // otherwise dark prism theme is not applied
      key={String(isBrowser)}
      className={styles.playgroundEditor}
    />
  )
}
function CollapsibleEditor({isExpanded, onExpand}) {
  const isBrowser = useIsBrowser()
  const prismTheme = usePrismTheme()

  return (
    <div
      className={clsx(
        styles.playgroundEditorContainer,
        !isExpanded && styles.playgroundEditorCollapsed,
      )}
      style={{
        '--playground-collapsed-lines': COLLAPSED_LINES,
        // Only after hydration, which keeps the server's light theme value.
        '--playground-editor-background': isBrowser
          ? prismTheme.plain.backgroundColor
          : undefined,
      }}
      // Show all of the code while it is edited, so that the caret stays
      // visible.
      onFocus={onExpand}
    >
      <ThemedLiveEditor />
    </div>
  )
}
function CodeSandboxIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1024 1024"
      className={styles.playgroundActionIcon}
    >
      <path d="M755 140.3l0.5-0.3h0.3L512 0 268.3 140h-0.3l0.8 0.4L68.6 256v512L512 1024l443.4-256V256L755 140.3z m-30 506.4v171.2L548 920.1V534.7L883.4 341v215.7l-158.4 90z m-584.4-90.6V340.8L476 534.4v385.7L300 818.5V646.7l-159.4-90.6zM511.7 280l171.1-98.3 166.3 96-336.9 194.5-337-194.6 165.7-95.7L511.7 280z" />
    </svg>
  )
}
function EditorWithHeader({lineCount, codeSandboxUrl}) {
  const isCollapsible = lineCount > MAX_LINES
  const [isExpanded, setIsExpanded] = React.useState(false)

  return (
    <>
      <Header>
        <span>
          <Translate
            id="theme.Playground.liveEditor"
            description="The live editor label of the live codeblocks"
          >
            Live Editor
          </Translate>
        </span>
        <span className={styles.playgroundActions}>
          {isCollapsible && (
            <button
              type="button"
              className={clsx(styles.playgroundAction, styles.playgroundToggle)}
              aria-expanded={isExpanded}
              onClick={() => setIsExpanded(expanded => !expanded)}
            >
              {/* Both labels take up space, so that the width stays the same
              on toggle. The hidden one is not part of the accessible name. */}
              <span className={clsx(isExpanded && styles.playgroundHidden)}>
                Expand code
              </span>
              <span className={clsx(!isExpanded && styles.playgroundHidden)}>
                Collapse code
              </span>
            </button>
          )}
          {codeSandboxUrl && (
            <a
              className={clsx(
                styles.playgroundAction,
                styles.playgroundIconAction,
              )}
              href={codeSandboxUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Edit in CodeSandbox (opens in a new tab)"
              title="Edit in CodeSandbox"
            >
              <CodeSandboxIcon />
            </a>
          )}
        </span>
      </Header>
      {isCollapsible ? (
        <CollapsibleEditor
          isExpanded={isExpanded}
          onExpand={() => setIsExpanded(true)}
        />
      ) : (
        <ThemedLiveEditor />
      )}
    </>
  )
}
export default function Playground({children, transformCode, ...props}) {
  const {
    siteConfig: {themeConfig},
  } = useDocusaurusContext()
  const {
    liveCodeBlock: {playgroundPosition},
  } = themeConfig
  const prismTheme = usePrismTheme()
  const noInline = props.metastring?.includes('noInline') ?? false
  const codeSandboxUrl = /\bcodesandbox="([^"]+)"/.exec(
    props.metastring ?? '',
  )?.[1]
  const code = children.replace(/\n$/, '')
  const lineCount = code.split('\n').length
  const editor = (
    <EditorWithHeader lineCount={lineCount} codeSandboxUrl={codeSandboxUrl} />
  )
  return (
    <div className={styles.playgroundContainer}>
      {/* @ts-expect-error: type incompatibility with refs */}
      <LiveProvider
        code={code}
        noInline={noInline}
        transformCode={transformCode ?? (code => `${code};`)}
        theme={prismTheme}
        {...props}
      >
        {playgroundPosition === 'top' ? (
          <>
            <Result />
            {editor}
          </>
        ) : (
          <>
            {editor}
            <Result />
          </>
        )}
      </LiveProvider>
    </div>
  )
}
