# stylis-plugin-rtl

Stylis RTL plugin based on CSSJanus

> NOTE! Use v1 of this plugin for styled-components v5, and v2 for libraries on stylis v4 (emotion 11, styled-components v6).

## Installation

### v1

```shell
yarn add stylis-plugin-rtl@^1
```

### v2

```shell
yarn add stylis-plugin-rtl stylis
```

## Usage with emotion

```javascript
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";

const rtlCache = createCache({ key: "rtl", stylisPlugins: [prefixer, rtlPlugin] });

function MakeItRTL({ children }) {
  return <CacheProvider value={rtlCache}>{children}</CacheProvider>;
}
```

#### NOTE: Match emotion's stylis version

`@emotion/cache` pins its own copy of stylis (currently `4.2.0`). Install the same version, `yarn add stylis@4.2.0`,
because the `prefixer` from stylis 4.3 and later throws `Cannot read properties of undefined (reading 'push')` on
styles compiled by emotion's copy, for example `&::placeholder` rules (#46). Check the version emotion uses with
`npm ls stylis`.

## Usage with styled-components v5+

```javascript
import styled, { StyleSheetManager } from "styled-components";
import rtlPlugin from "stylis-plugin-rtl";

const Box = styled.div`
  padding-left: 10px;
`;

function MakeItRTL() {
  return (
    <StyleSheetManager stylisPlugins={[rtlPlugin]}>
      <Box>My padding will be on the right!</Box>
    </StyleSheetManager>
  );
}
```

#### NOTE: Preventing flipping

Because minification removes all comments from your CSS before it passes to `<StyleSheetManager>`, `/* @noflip */` comment won't work. 
You will have to either:
- add an exclamation mark at the beginning of the comment, like this  `/*! @noflip */`, to prevent it from being removed
- disable minification entirely by setting `minify` to `false` in `.babelrc` (see [styled-components documentation](https://styled-components.com/docs/tooling#minification)).

<small>This is a fork of `stylis-rtl` for use with styled-components v5+</small>