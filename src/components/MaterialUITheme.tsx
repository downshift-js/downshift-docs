import React from 'react'
import {useColorMode} from '@docusaurus/theme-common'
import pink from '@material-ui/core/colors/pink'
import {createTheme, ThemeProvider} from '@material-ui/core/styles'

export function MaterialUITheme({children}: {children: React.ReactNode}) {
  const {colorMode} = useColorMode()
  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          type: colorMode,
          secondary: {main: colorMode === 'dark' ? pink[200] : pink[700]},
        },
        overrides: {
          MuiInputBase: {input: {'&::placeholder': {opacity: 0.7}}},
        },
      }),
    [colorMode],
  )

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}
