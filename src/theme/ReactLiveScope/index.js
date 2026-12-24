import React from 'react'
import {createPortal} from 'react-dom'
import {useColorMode} from '@docusaurus/theme-common'
import Downshift, {
  useCombobox,
  useSelect,
  useMultipleSelection,
  useTagGroup,
} from 'downshift'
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
import {defaultRangeExtractor, useVirtualizer} from '@tanstack/react-virtual'

function FrameStyles() {
  const {document: frameDocument} = useFrame()
  const {colorMode} = useColorMode()

  React.useEffect(() => {
    frameDocument.documentElement.dataset.theme = colorMode
  }, [frameDocument, colorMode])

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
  useMultipleSelection,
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
  useVirtualizer,
  ...React,
}
export default ReactLiveScope
