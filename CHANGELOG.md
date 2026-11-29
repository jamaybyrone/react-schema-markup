## [2.0.1](https://github.com/jamaybyrone/react-schema-markup/compare/v2.0.0...v2.0.1) (2026-11-29)


### Bug Fixes

* publish only dist and move react to peer dependencies ([#45](https://github.com/jamaybyrone/react-schema-markup/issues/45)) ([063faa2](https://github.com/jamaybyrone/react-schema-markup/commit/063faa2a353a39c44fb47a49cbf2c836eb103ad2))

# [2.0.0](https://github.com/jamaybyrone/react-schema-markup/compare/v1.4.0...v2.0.0) (2026-11-29)


### Features

* render all schema components server-side ([#44](https://github.com/jamaybyrone/react-schema-markup/issues/44)) ([d41dbb4](https://github.com/jamaybyrone/react-schema-markup/commit/d41dbb4b110cba80541b73807dd69b4f3e5e92a0))


### BREAKING CHANGES

* RichBreadCrumbs no longer reads window.location and
requires a `url` or `items` prop; without either it renders nothing.
RichPhotos no longer defaults license and acquireLicensePage to
<origin>/license. RichProduct no longer defaults sellerName to
"Default Seller" or currency to "USD". Empty sameAs arrays are omitted
rather than emitted as []. Passing next/script as ScriptWrap is
deprecated because it prevents server rendering.

# [1.4.0](https://github.com/jamaybyrone/react-schema-markup/compare/v1.3.2...v1.4.0) (2026-08-22)


### Features

* add 16 new schema.org components and modernize toolchain ([#42](https://github.com/jamaybyrone/react-schema-markup/issues/42)) ([6cbbfa9](https://github.com/jamaybyrone/react-schema-markup/commit/6cbbfa95450eb76673b14892026283eb36dcc821))

## [1.3.2](https://github.com/jamaybyrone/react-schema-markup/compare/v1.3.1...v1.3.2) (2026-03-18)


### Bug Fixes

* release ([#41](https://github.com/jamaybyrone/react-schema-markup/issues/41)) ([a3a04a4](https://github.com/jamaybyrone/react-schema-markup/commit/a3a04a46dbfe0cb5ee037e40572368c118fab9d2))

## [1.3.1](https://github.com/jamaybyrone/react-schema-markup/compare/v1.3.0...v1.3.1) (2026-03-18)






### Bug Fixes

* release ([#40](https://github.com/jamaybyrone/react-schema-markup/issues/40)) ([5151056](https://github.com/jamaybyrone/react-schema-markup/commit/515105633dcc73dc57260cd8cf459df4984d25e3))

# [1.3.0](https://github.com/jamaybyrone/react-schema-markup/compare/v1.2.4...v1.3.0) (2026-03-18)


### Features

* upgrade packages ([#39](https://github.com/jamaybyrone/react-schema-markup/issues/39)) ([87b703b](https://github.com/jamaybyrone/react-schema-markup/commit/87b703b42a929f3d1e410ac3eb901a4da605d019))

## [1.2.4](https://github.com/jamaybyrone/react-schema-markup/compare/v1.2.3...v1.2.4) (2024-11-20)


### Bug Fixes

* remove id ([#38](https://github.com/jamaybyrone/react-schema-markup/issues/38)) ([68217b4](https://github.com/jamaybyrone/react-schema-markup/commit/68217b4d2cd24c79fc88af297e84fef4ec323ac4))

## [1.2.3](https://github.com/jamaybyrone/react-schema-markup/compare/v1.2.2...v1.2.3) (2024-11-20)


### Bug Fixes

* added in missing image for events ([#37](https://github.com/jamaybyrone/react-schema-markup/issues/37)) ([0480323](https://github.com/jamaybyrone/react-schema-markup/commit/04803238e0e38d35521a9b98aa125dfa963283df))

## [1.2.2](https://github.com/jamaybyrone/react-schema-markup/compare/v1.2.1...v1.2.2) (2024-11-08)


### Bug Fixes

* faqs duplication of code ([3144c7a](https://github.com/jamaybyrone/react-schema-markup/commit/3144c7ab8417612ad5ae207c2ba11061244b3ad6))

## [1.2.1](https://github.com/jamaybyrone/react-schema-markup/compare/v1.2.0...v1.2.1) (2024-11-07)


### Bug Fixes

* added in prepublish ([c1d79e5](https://github.com/jamaybyrone/react-schema-markup/commit/c1d79e527be605c0149fc542deacf2b0d5c70c7b))

# [1.2.0](https://github.com/jamaybyrone/react-schema-markup/compare/v1.1.5...v1.2.0) (2024-11-07)


### Features

* webpack compiler ([2d5fccc](https://github.com/jamaybyrone/react-schema-markup/commit/2d5fccc0aa9e1d007c4fd012cf5fe72780a2ad63))

## [1.1.5](https://github.com/jamaybyrone/react-schema-markup/compare/v1.1.4...v1.1.5) (2024-11-07)


### Bug Fixes

* remove things from the package ([b7842b9](https://github.com/jamaybyrone/react-schema-markup/commit/b7842b9a05338d8b51d62834702868fbb40e8681))

## [1.1.4](https://github.com/jamaybyrone/react-schema-markup/compare/v1.1.3...v1.1.4) (2024-11-07)


### Bug Fixes

* build with tsc-aliases ([056ed26](https://github.com/jamaybyrone/react-schema-markup/commit/056ed264bfd794aab971835e317d97d6fc49c610))

## [1.1.3](https://github.com/jamaybyrone/react-schema-markup/compare/v1.1.2...v1.1.3) (2024-11-07)


### Bug Fixes

* build type definitions ([fde50a9](https://github.com/jamaybyrone/react-schema-markup/commit/fde50a9695e77fa586edf485a772fb1872134d56))
* Serverside rendering ([bec8f23](https://github.com/jamaybyrone/react-schema-markup/commit/bec8f238703a5b31eb8ec48fff66ba94dc6b29af))

## [1.1.2](https://github.com/jamaybyrone/react-schema-markup/compare/v1.1.1...v1.1.2) (2024-11-07)


### Bug Fixes

* Serverside rendering ([#35](https://github.com/jamaybyrone/react-schema-markup/issues/35)) ([29936f6](https://github.com/jamaybyrone/react-schema-markup/commit/29936f6bd415d3b3d548b51a94739ae019c360a0))
* updated tsconfig to include types in dist ([#34](https://github.com/jamaybyrone/react-schema-markup/issues/34)) ([c29e78f](https://github.com/jamaybyrone/react-schema-markup/commit/c29e78f8dd8eb5c6d977e85d5d83b9e96024e323))

## [1.1.1](https://github.com/jamaybyrone/react-schema-markup/compare/v1.1.0...v1.1.1) (2024-11-06)


### Bug Fixes

* added in keywords to src files ([#33](https://github.com/jamaybyrone/react-schema-markup/issues/33)) ([735eacc](https://github.com/jamaybyrone/react-schema-markup/commit/735eacc0681e98f88306dc7684c9e0e9e03dda7f))

# [1.1.0](https://github.com/jamaybyrone/react-schema-markup/compare/v1.0.1...v1.1.0) (2024-11-06)


### Bug Fixes

* update dependencies ([#14](https://github.com/jamaybyrone/react-schema-markup/issues/14)) ([f11e371](https://github.com/jamaybyrone/react-schema-markup/commit/f11e3719c06d15cf33b5d2d573549153f5fc66cd)), closes [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)
* update dependencies ([#15](https://github.com/jamaybyrone/react-schema-markup/issues/15)) ([5e3c9d8](https://github.com/jamaybyrone/react-schema-markup/commit/5e3c9d8f38c3c8ef716332a25416a43620bb1cbe)), closes [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)
* update dependencies ([#17](https://github.com/jamaybyrone/react-schema-markup/issues/17)) ([#18](https://github.com/jamaybyrone/react-schema-markup/issues/18)) ([de88700](https://github.com/jamaybyrone/react-schema-markup/commit/de887001c218edcca0aefe6bdf1df382ca7200a8)), closes [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)


### Features

* added in keywords tester ([#29](https://github.com/jamaybyrone/react-schema-markup/issues/29)) ([#30](https://github.com/jamaybyrone/react-schema-markup/issues/30)) ([85e36a6](https://github.com/jamaybyrone/react-schema-markup/commit/85e36a685f3b4b0f773c3e6b02aad457e016ef0b))
* added in keywords tester ([#29](https://github.com/jamaybyrone/react-schema-markup/issues/29)) ([#31](https://github.com/jamaybyrone/react-schema-markup/issues/31)) ([c3478c6](https://github.com/jamaybyrone/react-schema-markup/commit/c3478c63539f63e77beb7a9e66cc68cd78a88b8c))
* added in keywordss ([#28](https://github.com/jamaybyrone/react-schema-markup/issues/28)) ([7219b42](https://github.com/jamaybyrone/react-schema-markup/commit/7219b42e373060a97ffc5f1434b0b7f5e8e7afa0))

# [1.1.0](https://github.com/jamaybyrone/react-schema-markup/compare/v1.0.1...v1.1.0) (2024-11-06)




### Bug Fixes

* update dependencies ([#14](https://github.com/jamaybyrone/react-schema-markup/issues/14)) ([f11e371](https://github.com/jamaybyrone/react-schema-markup/commit/f11e3719c06d15cf33b5d2d573549153f5fc66cd)), closes [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)
* update dependencies ([#15](https://github.com/jamaybyrone/react-schema-markup/issues/15)) ([5e3c9d8](https://github.com/jamaybyrone/react-schema-markup/commit/5e3c9d8f38c3c8ef716332a25416a43620bb1cbe)), closes [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)
* update dependencies ([#17](https://github.com/jamaybyrone/react-schema-markup/issues/17)) ([#18](https://github.com/jamaybyrone/react-schema-markup/issues/18)) ([de88700](https://github.com/jamaybyrone/react-schema-markup/commit/de887001c218edcca0aefe6bdf1df382ca7200a8)), closes [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)


### Features

* added in keywords tester ([#29](https://github.com/jamaybyrone/react-schema-markup/issues/29)) ([#30](https://github.com/jamaybyrone/react-schema-markup/issues/30)) ([85e36a6](https://github.com/jamaybyrone/react-schema-markup/commit/85e36a685f3b4b0f773c3e6b02aad457e016ef0b))
* added in keywordss ([#28](https://github.com/jamaybyrone/react-schema-markup/issues/28)) ([7219b42](https://github.com/jamaybyrone/react-schema-markup/commit/7219b42e373060a97ffc5f1434b0b7f5e8e7afa0))

# [1.1.0](https://github.com/jamaybyrone/react-schema-markup/compare/v1.0.1...v1.1.0) (2024-11-06)




### Bug Fixes

* update dependencies ([#14](https://github.com/jamaybyrone/react-schema-markup/issues/14)) ([f11e371](https://github.com/jamaybyrone/react-schema-markup/commit/f11e3719c06d15cf33b5d2d573549153f5fc66cd)), closes [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)
* update dependencies ([#15](https://github.com/jamaybyrone/react-schema-markup/issues/15)) ([5e3c9d8](https://github.com/jamaybyrone/react-schema-markup/commit/5e3c9d8f38c3c8ef716332a25416a43620bb1cbe)), closes [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)
* update dependencies ([#17](https://github.com/jamaybyrone/react-schema-markup/issues/17)) ([#18](https://github.com/jamaybyrone/react-schema-markup/issues/18)) ([de88700](https://github.com/jamaybyrone/react-schema-markup/commit/de887001c218edcca0aefe6bdf1df382ca7200a8)), closes [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)


### Features

* added in keywordss ([#28](https://github.com/jamaybyrone/react-schema-markup/issues/28)) ([7219b42](https://github.com/jamaybyrone/react-schema-markup/commit/7219b42e373060a97ffc5f1434b0b7f5e8e7afa0))

# [1.1.0](https://github.com/jamaybyrone/react-schema-markup/compare/v1.0.1...v1.1.0) (2024-11-06)


### Bug Fixes

* update dependencies ([#14](https://github.com/jamaybyrone/react-schema-markup/issues/14)) ([f11e371](https://github.com/jamaybyrone/react-schema-markup/commit/f11e3719c06d15cf33b5d2d573549153f5fc66cd)), closes [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)
* update dependencies ([#15](https://github.com/jamaybyrone/react-schema-markup/issues/15)) ([5e3c9d8](https://github.com/jamaybyrone/react-schema-markup/commit/5e3c9d8f38c3c8ef716332a25416a43620bb1cbe)), closes [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)
* update dependencies ([#17](https://github.com/jamaybyrone/react-schema-markup/issues/17)) ([#18](https://github.com/jamaybyrone/react-schema-markup/issues/18)) ([de88700](https://github.com/jamaybyrone/react-schema-markup/commit/de887001c218edcca0aefe6bdf1df382ca7200a8)), closes [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)


### Features

* added in keywordss ([#28](https://github.com/jamaybyrone/react-schema-markup/issues/28)) ([7219b42](https://github.com/jamaybyrone/react-schema-markup/commit/7219b42e373060a97ffc5f1434b0b7f5e8e7afa0))

# [1.1.0](https://github.com/jamaybyrone/react-schema-markup/compare/v1.0.1...v1.1.0) (2024-11-06)


### Bug Fixes

* update dependencies ([#14](https://github.com/jamaybyrone/react-schema-markup/issues/14)) ([f11e371](https://github.com/jamaybyrone/react-schema-markup/commit/f11e3719c06d15cf33b5d2d573549153f5fc66cd)), closes [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)
* update dependencies ([#15](https://github.com/jamaybyrone/react-schema-markup/issues/15)) ([5e3c9d8](https://github.com/jamaybyrone/react-schema-markup/commit/5e3c9d8f38c3c8ef716332a25416a43620bb1cbe)), closes [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)
* update dependencies ([#17](https://github.com/jamaybyrone/react-schema-markup/issues/17)) ([1a9aa8d](https://github.com/jamaybyrone/react-schema-markup/commit/1a9aa8d5426065ebfc6cf61fd0d7189e7c9e204d)), closes [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)
* update dependencies ([#17](https://github.com/jamaybyrone/react-schema-markup/issues/17)) ([#18](https://github.com/jamaybyrone/react-schema-markup/issues/18)) ([de88700](https://github.com/jamaybyrone/react-schema-markup/commit/de887001c218edcca0aefe6bdf1df382ca7200a8)), closes [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#4](https://github.com/jamaybyrone/react-schema-markup/issues/4) [#6](https://github.com/jamaybyrone/react-schema-markup/issues/6) [#8](https://github.com/jamaybyrone/react-schema-markup/issues/8) [#13](https://github.com/jamaybyrone/react-schema-markup/issues/13) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12) [#11](https://github.com/jamaybyrone/react-schema-markup/issues/11) [#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)


### Features

* added in keywords ([a38d5a5](https://github.com/jamaybyrone/react-schema-markup/commit/a38d5a549334dadd6ea78a9ae745fda9d27d8a04))
* added in keywords ([076b831](https://github.com/jamaybyrone/react-schema-markup/commit/076b8315829753e57ad6a846264daf192112e255))
* added in keywords ([27ab6bd](https://github.com/jamaybyrone/react-schema-markup/commit/27ab6bdd919b21b1e15c79dc37717868a4e50405))
* added in keywords ([fb4729d](https://github.com/jamaybyrone/react-schema-markup/commit/fb4729ddf1ff53afc8d0ae1342b59b3255591806))
* added in keywords ([#21](https://github.com/jamaybyrone/react-schema-markup/issues/21)) ([4f70241](https://github.com/jamaybyrone/react-schema-markup/commit/4f70241e60f80903f09a9993c09d839f2bb0e624))

## [1.0.1](https://github.com/jamaybyrone/react-schema-markup/compare/v1.0.0...v1.0.1) (2024-11-06)


### Bug Fixes

* update dependencies ([#11](https://github.com/jamaybyrone/react-schema-markup/issues/11)) ([#12](https://github.com/jamaybyrone/react-schema-markup/issues/12)) ([2be0706](https://github.com/jamaybyrone/react-schema-markup/commit/2be0706089e4c70a9efcb42bc76773d971346ea7))

# 1.0.0 (2024-11-06)


### Features

* First Release ([#4](https://github.com/jamaybyrone/react-schema-markup/issues/4)) ([#5](https://github.com/jamaybyrone/react-schema-markup/issues/5)) ([7e770e9](https://github.com/jamaybyrone/react-schema-markup/commit/7e770e9d1b06511aa27525796ff98a2fc4c38355))
