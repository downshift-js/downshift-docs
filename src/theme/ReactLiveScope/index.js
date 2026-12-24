import React from 'react'
import {createPortal} from 'react-dom'
import {useColorMode} from '@docusaurus/theme-common'
import Downshift, {useCombobox, useSelect, useTagGroup} from 'downshift'
import cx from 'clsx'
import ExpandMoreIcon from '@material-ui/icons/ExpandMore'
import ExpandLessIcon from '@material-ui/icons/ExpandLess'
import {
  Box,
  Button,
  IconButton,
  Input,
  FormLabel,
  List,
  ListItem,
  ListItemText,
} from '@material-ui/core'
import Frame, {useFrame} from 'react-frame-component'
import {defaultRangeExtractor, useVirtual} from 'react-virtual'

// The padding of a live code block's result, from src/theme/Playground.
const RESULT_PADDING = '1rem'

function FrameStyles() {
  const {document: frameDocument} = useFrame()
  const {colorMode} = useColorMode()

  React.useEffect(() => {
    frameDocument.documentElement.dataset.theme = colorMode
    // Chrome paints an iframe opaque when its color scheme differs from that of
    // its document.
    frameDocument.defaultView.frameElement.style.colorScheme = colorMode
  }, [frameDocument, colorMode])

  // Lay the iframe out like the other results: it covers the result's padding,
  // which its body takes over, so focus rings and shadows are not cut off. It
  // keeps the height of its content, and an open menu, which is positioned and
  // adds nothing to that height, hangs over the code below, as in the other
  // results: the iframe grows by the menu's overflow and a negative bottom
  // margin takes that back. The body fills the iframe, so measure its children.
  React.useEffect(() => {
    const {documentElement, body, defaultView} = frameDocument
    const frame = defaultView.frameElement
    documentElement.style.background = 'transparent'
    body.style.background = 'transparent'
    body.style.margin = '0'
    body.style.padding = RESULT_PADDING
    frame.style.display = 'block'
    frame.style.width = `calc(100% + 2 * ${RESULT_PADDING})`
    frame.style.margin = `-${RESULT_PADDING}`
    function fit() {
      let contentBottom = 0
      let menuBottom = 0
      for (const element of body.querySelectorAll('*')) {
        const {position} = defaultView.getComputedStyle(element)
        const {bottom} = element.getBoundingClientRect()
        if (element.parentElement === body) {
          contentBottom = Math.max(contentBottom, bottom)
        } else if (position === 'absolute' || position === 'fixed') {
          menuBottom = Math.max(menuBottom, bottom)
        }
      }
      const padding = parseFloat(
        defaultView.getComputedStyle(body).paddingBottom,
      )
      const overflow = Math.max(0, Math.ceil(menuBottom - contentBottom))
      frame.style.height = `${Math.ceil(contentBottom + padding) + overflow}px`
      frame.style.marginBottom = `calc(-${RESULT_PADDING} - ${overflow}px)`
    }
    fit()
    const mutationObserver = new defaultView.MutationObserver(fit)
    mutationObserver.observe(body, {
      subtree: true,
      childList: true,
      attributes: true,
      characterData: true,
    })
    const resizeObserver = new defaultView.ResizeObserver(fit)
    for (const child of body.children) {
      resizeObserver.observe(child)
    }
    return () => {
      mutationObserver.disconnect()
      resizeObserver.disconnect()
    }
  }, [frameDocument])

  const stylesheets = document.querySelectorAll('link[rel="stylesheet"]')
  return createPortal(
    Array.from(stylesheets, ({href, media}) => (
      <link key={href} rel="stylesheet" href={href} media={media} />
    )),
    frameDocument.head,
  )
}

// Add react-live imports you need here
const ReactLiveScope = {
  React,
  Downshift,
  useCombobox,
  useSelect,
  useTagGroup,
  cx,
  Box,
  ExpandMoreIcon,
  ExpandLessIcon,
  IconButton,
  Button,
  Input,
  FormLabel,
  List,
  ListItem,
  ListItemText,
  Frame,
  FrameStyles,
  useFrame,
  defaultRangeExtractor,
  useVirtual,
  ...React,
}
export default ReactLiveScope
