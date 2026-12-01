## [4.8.1](https://github.com/claritylabs-inc/cl-sdk/compare/v4.8.0...v4.8.1) (2026-12-01)


### Bug Fixes

* **extraction:** deprecate model-driven extraction pipeline ([#12](https://github.com/claritylabs-inc/cl-sdk/issues/12)) ([b8f76e0](https://github.com/claritylabs-inc/cl-sdk/commit/b8f76e0d692e8f4ce842cdc9e6769ef01bbff904))

# [4.8.0](https://github.com/claritylabs-inc/cl-sdk/compare/v4.7.1...v4.8.0) (2026-09-17)


### Bug Fixes

* **extraction:** bind complete-context audit receipts and support Zod peers ([9904f0a](https://github.com/claritylabs-inc/cl-sdk/commit/9904f0ac32a70450e47a4470653980d531b65230))
* **extraction:** partition audit questions before source context ([9049b51](https://github.com/claritylabs-inc/cl-sdk/commit/9049b51f0670841993614d1e548edbb2a5e0f728))


### Features

* audit extraction evidence in both directions ([a058a15](https://github.com/claritylabs-inc/cl-sdk/commit/a058a15963213fcc140ed3af84c46fca8f002468))


### Performance Improvements

* **extraction:** index complete source identities once per audit ([5b2959f](https://github.com/claritylabs-inc/cl-sdk/commit/5b2959f3055e4cda43d617406a9140a0115a6a3c))
* **extraction:** measure invariant audit state once per round ([67386d1](https://github.com/claritylabs-inc/cl-sdk/commit/67386d142a5131c27be96986cb9d3e32bf3c1b58))

## [4.7.1](https://github.com/claritylabs-inc/cl-sdk/compare/v4.7.0...v4.7.1) (2026-09-17)


### Bug Fixes

* expose dependency-free decision subpath ([4e48041](https://github.com/claritylabs-inc/cl-sdk/commit/4e4804139e8ca1b4e1b27105dab763389d730b8e))

# [4.7.0](https://github.com/claritylabs-inc/cl-sdk/compare/v4.6.0...v4.7.0) (2026-09-17)


### Bug Fixes

* isolate shadow decisions and propagate synchronous aborts ([2588b58](https://github.com/claritylabs-inc/cl-sdk/commit/2588b58ab4169d962b7c2fa05b6d2ea57e76071e))
* preserve bounded cleanup and source coverage invariants ([e826ce4](https://github.com/claritylabs-inc/cl-sdk/commit/e826ce46d5a3a2d3288c64b32a07b7c8ea1ae777))


### Features

* add provider-agnostic structured decision cascade ([cfe6970](https://github.com/claritylabs-inc/cl-sdk/commit/cfe69701608d35c181b2a5e4000ce04db7c64f00))
* integrate evidence-gated decisions across SDK workflows ([7d7801f](https://github.com/claritylabs-inc/cl-sdk/commit/7d7801f5b65af7404d516f1bb074620dcdee5cb0))

# [4.6.0](https://github.com/claritylabs-inc/cl-sdk/compare/v4.5.0...v4.6.0) (2026-08-11)


### Features

* add evidence-gated resumable extraction ([e61898d](https://github.com/claritylabs-inc/cl-sdk/commit/e61898d97a7602bc94a66fbad1ba6cded13a67e3))

# [4.5.0](https://github.com/claritylabs-inc/cl-sdk/compare/v4.4.2...v4.5.0) (2026-07-30)


### Features

* **taxonomy:** add canonical ACORD policy classification ([#6](https://github.com/claritylabs-inc/cl-sdk/issues/6)) ([e3e5ce0](https://github.com/claritylabs-inc/cl-sdk/commit/e3e5ce0060a81d79aa6e7fb9eaa68bf534fbfd25))

## [4.4.2](https://github.com/claritylabs-inc/cl-sdk/compare/v4.4.1...v4.4.2) (2026-07-21)


### Bug Fixes

* **release:** allow npm registry propagation ([402cf5f](https://github.com/claritylabs-inc/cl-sdk/commit/402cf5fa6ab3a53253b03d256cff93e9d7b5a5f3))

## [4.4.1](https://github.com/claritylabs-inc/cl-sdk/compare/v4.4.0...v4.4.1) (2026-07-21)


### Bug Fixes

* **extraction:** map policy-period declaration dates ([8211b83](https://github.com/claritylabs-inc/cl-sdk/commit/8211b83739d9e2e6e31aac48741c2e95272dc17c))

# [4.4.0](https://github.com/claritylabs-inc/cl-sdk/compare/v4.3.0...v4.4.0) (2026-07-13)


### Features

* **extraction:** add source-grounded coverage recovery ([3764b3d](https://github.com/claritylabs-inc/cl-sdk/commit/3764b3d52f928088f9014bf71b9dce08130f549c))

# [4.3.0](https://github.com/claritylabs-inc/cl-sdk/compare/v4.2.0...v4.3.0) (2026-07-11)


### Features

* **extraction:** preserve source-backed policy parties ([f875841](https://github.com/claritylabs-inc/cl-sdk/commit/f87584103fd6bd97996ddf9912cb0c1fac70b32c))

# [4.2.0](https://github.com/claritylabs-inc/cl-sdk/compare/v4.1.0...v4.2.0) (2026-07-08)


### Features

* add coverage line of business metadata ([91f6aca](https://github.com/claritylabs-inc/cl-sdk/commit/91f6aca3a6dc48a22802a97e0b9ff1d90a62a57f))

# [4.1.0](https://github.com/claritylabs-inc/cl-sdk/compare/v4.0.1...v4.1.0) (2026-07-08)


### Features

* **extraction:** emit declaration facts ([f81d0bc](https://github.com/claritylabs-inc/cl-sdk/commit/f81d0bc5116224bd41ea9ca805571db9408e93df))

## [4.0.2](https://github.com/claritylabs-inc/cl-sdk/compare/v4.0.1...v4.0.2) (2026-07-08)


### Features

* **extraction:** emit source-backed operational declaration facts for named-insured identity details

## [4.0.1](https://github.com/claritylabs-inc/cl-sdk/compare/v4.0.0...v4.0.1) (2026-07-07)


### Bug Fixes

* **release:** publish cl-sdk after npm tombstone ([966b3d3](https://github.com/claritylabs-inc/cl-sdk/commit/966b3d3f6b3d39e226159d49d26ecd47e0a24f36))

# [4.0.0](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.13...v4.0.0) (2026-07-07)


* feat!: migrate extraction classification to ACORD lines of business ([de418c6](https://github.com/claritylabs-inc/cl-sdk/commit/de418c68bdf3687b77dc302d1373233b1f5fa681))


### BREAKING CHANGES

* PolicyOperationalProfile now emits linesOfBusiness with ACORD AcordLobCode values instead of the legacy policyTypes field, and the public PolicyType enum is replaced by ACORD LOB exports.

## [3.2.13](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.12...v3.2.13) (2026-07-03)


### Bug Fixes

* **extraction:** infer policy types from coverage evidence ([21c9ca0](https://github.com/claritylabs-inc/cl-sdk/commit/21c9ca028bbfc3b48dba5517a71339c0e9475512))

## [3.2.12](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.11...v3.2.12) (2026-07-03)


### Bug Fixes

* **extraction:** augment policy types from coverage evidence ([7ee7acd](https://github.com/claritylabs-inc/cl-sdk/commit/7ee7acd15c4e168870959c294ef4c0c389c23bd0))

## [3.2.11](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.10...v3.2.11) (2026-07-03)


### Bug Fixes

* **extraction:** keep billing rows out of coverage profile ([0c6beca](https://github.com/claritylabs-inc/cl-sdk/commit/0c6beca7178b228084e9a09dfd14b18a4d068444))

## [3.2.10](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.9...v3.2.10) (2026-07-03)


### Bug Fixes

* **extraction:** simplify source-span profile evidence ([6a4ca76](https://github.com/claritylabs-inc/cl-sdk/commit/6a4ca768bc15b0a245c5e13b176bdbe1e10fc0b9))

## [3.2.9](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.8...v3.2.9) (2026-07-03)


### Bug Fixes

* **extraction:** keep coverage repair non-additive ([c42de67](https://github.com/claritylabs-inc/cl-sdk/commit/c42de6743c2302a6235016b8f1f1b5d9ea606e57))

## [3.2.8](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.7...v3.2.8) (2026-07-03)


### Bug Fixes

* **extraction:** preserve scheduled coverages during cleanup ([319c044](https://github.com/claritylabs-inc/cl-sdk/commit/319c044ee691303795db6553e1cd0f175263746f))

## [3.2.7](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.6...v3.2.7) (2026-07-03)


### Bug Fixes

* **extraction:** include coverage schedule continuations ([8579d73](https://github.com/claritylabs-inc/cl-sdk/commit/8579d73890e6b95f79fd22784bdfde37b6d6c3b7))

## [3.2.6](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.5...v3.2.6) (2026-07-03)


### Bug Fixes

* **extraction:** allow coverage cleanup term additions ([62d173d](https://github.com/claritylabs-inc/cl-sdk/commit/62d173d614b30af4f92a25406d293b0859277a36))

## [3.2.5](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.4...v3.2.5) (2026-07-03)


### Bug Fixes

* **extraction:** keep declaration page context ([d9fe10c](https://github.com/claritylabs-inc/cl-sdk/commit/d9fe10c6268243a15cf235d404b5136648f0f60b))

## [3.2.4](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.3...v3.2.4) (2026-07-03)


### Bug Fixes

* **extraction:** focus operational evidence on schedules ([a13ce13](https://github.com/claritylabs-inc/cl-sdk/commit/a13ce136d037afb68df3ad961304b1b6b1b182c8))

## [3.2.3](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.2...v3.2.3) (2026-07-03)


### Bug Fixes

* **extraction:** prefer row evidence for operational profiles ([fe0618f](https://github.com/claritylabs-inc/cl-sdk/commit/fe0618f6ad9e3710f54f0c4c26606d866d8d2578))

## [3.2.2](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.1...v3.2.2) (2026-07-03)


### Bug Fixes

* **extraction:** use compact source evidence for operational profiles ([71fc275](https://github.com/claritylabs-inc/cl-sdk/commit/71fc2754e141ae7b3fcb98f2c3fad0b85b5057bc))

## [3.2.1](https://github.com/claritylabs-inc/cl-sdk/compare/v3.2.0...v3.2.1) (2026-07-03)


### Bug Fixes

* **extraction:** remove retired form inventory task kind ([81b56ca](https://github.com/claritylabs-inc/cl-sdk/commit/81b56ca637965f71e8bdf3c818def7778a2c6cfc))

# [3.2.0](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.26...v3.2.0) (2026-07-03)


### Features

* **extraction:** require source spans for policy extraction ([c6d88da](https://github.com/claritylabs-inc/cl-sdk/commit/c6d88da88329e975e07bea696b1c194ee9156dda))

## [3.1.26](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.25...v3.1.26) (2026-07-02)


### Bug Fixes

* **extraction:** clarify producer agency extraction ([ff71956](https://github.com/claritylabs-inc/cl-sdk/commit/ff719563f720b85dad95f759375e2cbed2728ce0))

## [3.1.25](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.24...v3.1.25) (2026-07-02)


### Bug Fixes

* **extraction:** remove source tree table display normalization ([9733e47](https://github.com/claritylabs-inc/cl-sdk/commit/9733e4756dec53215eaadbae8a28861e2bcb618c))

## [3.1.24](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.23...v3.1.24) (2026-07-02)


### Bug Fixes

* **extraction:** remove source tree organizer ([025110f](https://github.com/claritylabs-inc/cl-sdk/commit/025110f1a7e54a6f1fe7bfb670f43c8c1a23c23b))

## [3.1.23](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.22...v3.1.23) (2026-07-02)


### Bug Fixes

* **extraction:** bound source tree organizer batches ([b69be36](https://github.com/claritylabs-inc/cl-sdk/commit/b69be36795c343a729f657c7744124fee5400b31))

## [3.1.22](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.21...v3.1.22) (2026-07-02)


### Bug Fixes

* **extraction:** bound source tree organizer calls ([955cd3a](https://github.com/claritylabs-inc/cl-sdk/commit/955cd3ac238fedcf15e66322959fdd351549baed))

## [3.1.21](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.20...v3.1.21) (2026-07-02)


### Bug Fixes

* **extraction:** improve source tree structure organization ([047c742](https://github.com/claritylabs-inc/cl-sdk/commit/047c742277c88a57228fa185ace8e0a06590a041))

## [3.1.20](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.19...v3.1.20) (2026-07-01)


### Bug Fixes

* improve source-tree coverage cleanup ([2077b5a](https://github.com/claritylabs-inc/cl-sdk/commit/2077b5a7a59beed01eb47474eb938acd9a2c3766))

## [3.1.19](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.18...v3.1.19) (2026-07-01)


### Bug Fixes

* **extraction:** avoid source-tree retry storms ([bb783f4](https://github.com/claritylabs-inc/cl-sdk/commit/bb783f48fda96b59ea12449c964b3106aff163d7))

## [3.1.18](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.17...v3.1.18) (2026-07-01)


### Bug Fixes

* **extraction:** parallelize source-tree cleanup ([0fec5bb](https://github.com/claritylabs-inc/cl-sdk/commit/0fec5bb7e0984f1b87c0be9737ced18cf5966aee))

## [3.1.17](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.16...v3.1.17) (2026-07-01)


### Bug Fixes

* **extraction:** preserve scoped coverage limit display ([5149602](https://github.com/claritylabs-inc/cl-sdk/commit/5149602ba6e193e64b6251f9b57dfc1c44a13172))

## [3.1.16](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.15...v3.1.16) (2026-07-01)


### Bug Fixes

* **extraction:** clean source tree table delimiters ([1e201c8](https://github.com/claritylabs-inc/cl-sdk/commit/1e201c88e4b8592565c776e41ee2c77e28d8558e))

## [3.1.9](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.8...v3.1.9) (2026-06-30)


### Bug Fixes

* **extraction:** scope visual table header repairs ([17c9209](https://github.com/claritylabs-inc/cl-sdk/commit/17c92093d5fee5940bb9cb0d932554154448a9d2))

## [3.1.8](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.7...v3.1.8) (2026-06-30)


### Bug Fixes

* **extraction:** use model-driven operational profiles ([39b2119](https://github.com/claritylabs-inc/cl-sdk/commit/39b21194a3f78a971370c5481a4a171649dc45af))

## [3.1.7](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.6...v3.1.7) (2026-06-26)


### Bug Fixes

* **extraction:** generalize visual table repair selection ([9f4dee0](https://github.com/claritylabs-inc/cl-sdk/commit/9f4dee084711ab9efbf2b7f98d8e10e4731342dc))

## [3.1.6](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.5...v3.1.6) (2026-06-26)


### Bug Fixes

* repair visual table source rows ([f6d21df](https://github.com/claritylabs-inc/cl-sdk/commit/f6d21dffdce7f2a4b60bd7550d77ac180176c6d1))

## [3.1.5](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.4...v3.1.5) (2026-06-25)


### Bug Fixes

* **core:** recurse strict schema defaults ([52d0030](https://github.com/claritylabs-inc/cl-sdk/commit/52d00309e191b2c9bec5cb4266b5f00b90b19c6b))

## [3.1.4](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.3...v3.1.4) (2026-06-25)


### Bug Fixes

* **extraction:** require source-backed identity records ([cde5c49](https://github.com/claritylabs-inc/cl-sdk/commit/cde5c498d96d3f703c5add4ff96038ba4ff0b950))

## [3.1.3](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.2...v3.1.3) (2026-06-24)


### Bug Fixes

* **extraction:** clean operational profile projections ([23c6a62](https://github.com/claritylabs-inc/cl-sdk/commit/23c6a629a97f00ef7d9b5817ec92c52b1c6ec740))

## [3.1.2](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.1...v3.1.2) (2026-06-24)


### Bug Fixes

* **release:** delete failed release tags through api ([525a786](https://github.com/claritylabs-inc/cl-sdk/commit/525a78662e863a79d17b0d252c1dc44ef5f54df3))

## [3.1.1](https://github.com/claritylabs-inc/cl-sdk/compare/v3.1.0...v3.1.1) (2026-06-24)


### Bug Fixes

* **extraction:** normalize coverage schedule table terms ([3852f7c](https://github.com/claritylabs-inc/cl-sdk/commit/3852f7c2ef6515e0658bc1d1196561768ef0120b))

# [3.1.0](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.33...v3.1.0) (2026-06-18)


### Features

* **application:** add reusable intake engine ([9105f01](https://github.com/claritylabs-inc/cl-sdk/commit/9105f01dd276a8657d1acfe9d91484d9c22bd7ed))

## [3.0.33](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.32...v3.0.33) (2026-06-15)


### Bug Fixes

* **extraction:** normalize source-backed party identities ([00f5f4b](https://github.com/claritylabs-inc/cl-sdk/commit/00f5f4b40e9ec25bd9175c994fb7938b806690a5))
* **extraction:** preserve declaration coverage schedules ([2397a3d](https://github.com/claritylabs-inc/cl-sdk/commit/2397a3d5b94d4f3cef3792ac3e79fac0d0694ce6))

## [3.0.32](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.31...v3.0.32) (2026-06-09)


### Bug Fixes

* **extraction:** reject label-only identity hints ([d15d2a1](https://github.com/claritylabs-inc/cl-sdk/commit/d15d2a128334a41820f3bd9ba4784347acdae9ac))

## [3.0.31](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.30...v3.0.31) (2026-06-09)


### Bug Fixes

* **extraction:** keep deterministic identity facts clean ([194f3fb](https://github.com/claritylabs-inc/cl-sdk/commit/194f3fb2686d5ea6619c0d4162f238680f80ce3f))

## [3.0.30](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.29...v3.0.30) (2026-06-09)


### Bug Fixes

* **extraction:** prefer declaration policy facts ([5ca50af](https://github.com/claritylabs-inc/cl-sdk/commit/5ca50af7da0f82f33deb956c0d6ba5509deadb8f))

## [3.0.29](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.28...v3.0.29) (2026-06-09)


### Bug Fixes

* **extraction:** infer personal policy profiles ([56a5495](https://github.com/claritylabs-inc/cl-sdk/commit/56a5495747c335d7b8400b2518b66a95e67d29c9))

## [3.0.28](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.27...v3.0.28) (2026-06-09)


### Bug Fixes

* **extraction:** preserve nullable operational coverage rows ([61154c6](https://github.com/claritylabs-inc/cl-sdk/commit/61154c6ea2801111596ac208d52219e09edf665e))

## [3.0.27](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.26...v3.0.27) (2026-06-04)


### Bug Fixes

* **extraction:** use first-column coverage labels ([cb90860](https://github.com/claritylabs-inc/cl-sdk/commit/cb90860d77e25ed49209e5eb4523282be0b4434f))

## [3.0.26](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.25...v3.0.26) (2026-06-04)


### Bug Fixes

* **extraction:** drop defense expense prose coverage rows ([0a3bf34](https://github.com/claritylabs-inc/cl-sdk/commit/0a3bf3429765c8f2c00bdb89d1119a63fbdf35b1))

## [3.0.25](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.24...v3.0.25) (2026-06-04)


### Bug Fixes

* **extraction:** filter non-coverage schedule rows ([a43c176](https://github.com/claritylabs-inc/cl-sdk/commit/a43c17618c1ccab79a48cb4bdab863a722fe68ca))

## [3.0.24](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.23...v3.0.24) (2026-06-04)


### Bug Fixes

* **extraction:** keep source-native coverage schedules ([7e27451](https://github.com/claritylabs-inc/cl-sdk/commit/7e27451c3e26a756383f6c7c39a3da7c034c1523))

## [3.0.23](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.22...v3.0.23) (2026-06-04)


### Bug Fixes

* **extraction:** model coverage schedules as coverage units ([c76e4c6](https://github.com/claritylabs-inc/cl-sdk/commit/c76e4c641b0cffb198a88a26736325e60e7c8113))

## [3.0.22](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.21...v3.0.22) (2026-06-04)


### Bug Fixes

* **extraction:** limit source page title repair ([38d1a78](https://github.com/claritylabs-inc/cl-sdk/commit/38d1a78398d34e1db8f56dd77fb678e993d076c6))

## [3.0.21](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.20...v3.0.21) (2026-06-04)


### Bug Fixes

* **extraction:** name source pages from titles ([9a31d6f](https://github.com/claritylabs-inc/cl-sdk/commit/9a31d6f3fb12fc3aa81d1ac06054378740375214))

## [3.0.20](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.19...v3.0.20) (2026-06-04)


### Bug Fixes

* **extraction:** normalize source-native form inventory ([91743dc](https://github.com/claritylabs-inc/cl-sdk/commit/91743dcf20d9d90e908d4f16ad33f2e97e1e33f4))

## [3.0.19](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.18...v3.0.19) (2026-06-04)


### Bug Fixes

* **extraction:** use form inventory for source-native hierarchy ([9a13905](https://github.com/claritylabs-inc/cl-sdk/commit/9a139053b25d59887f80aaf70a339bce2924858b))

## [3.0.18](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.17...v3.0.18) (2026-06-04)


### Bug Fixes

* **extraction:** build section hierarchy from source titles ([cfd229c](https://github.com/claritylabs-inc/cl-sdk/commit/cfd229c0ca8f1d2514fb4e3d29f96d4d8aa95140))

## [3.0.17](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.16...v3.0.17) (2026-06-04)


### Bug Fixes

* **extraction:** reject prose title blocks ([0f492d2](https://github.com/claritylabs-inc/cl-sdk/commit/0f492d2b91ed2d3e930566de4716a88314b605f2))

## [3.0.16](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.15...v3.0.16) (2026-06-04)


### Bug Fixes

* **extraction:** tighten source title blocks ([833da5f](https://github.com/claritylabs-inc/cl-sdk/commit/833da5ffaddc5fcbf350202907464a931898a05b))

## [3.0.15](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.14...v3.0.15) (2026-06-04)


### Bug Fixes

* **extraction:** simplify source title hierarchy ([2077071](https://github.com/claritylabs-inc/cl-sdk/commit/2077071aa4c82f9a1a490ba324f2cc0370935374))

## [3.0.14](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.13...v3.0.14) (2026-06-04)


### Bug Fixes

* **extraction:** normalize source outline order ([474b50d](https://github.com/claritylabs-inc/cl-sdk/commit/474b50d11d708afdd35038dbb368b12327b688ed))

## [3.0.13](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.12...v3.0.13) (2026-06-04)


### Bug Fixes

* **extraction:** trust deterministic source outline ([2728afa](https://github.com/claritylabs-inc/cl-sdk/commit/2728afa06c384e0ee6003f1315b04c1cbdd12bc2))

## [3.0.12](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.11...v3.0.12) (2026-06-04)


### Bug Fixes

* **extraction:** simplify source tree hierarchy ([b0cf6fb](https://github.com/claritylabs-inc/cl-sdk/commit/b0cf6fb4797dfc199a5e06b50f7ec9522d665572))

## [3.0.11](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.10...v3.0.11) (2026-06-04)


### Bug Fixes

* **extraction:** bound source tree organization ([7c2803f](https://github.com/claritylabs-inc/cl-sdk/commit/7c2803fcb367211d1e74480a6954485febbd3d14))

## [3.0.10](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.9...v3.0.10) (2026-06-03)


### Bug Fixes

* **extraction:** avoid duplicating source tree in model options ([f9cfee1](https://github.com/claritylabs-inc/cl-sdk/commit/f9cfee1249d15b46c9dbd351bd9bd8aa13557302))

## [3.0.9](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.8...v3.0.9) (2026-06-03)


### Bug Fixes

* **extraction:** normalize semantic source hierarchy ([5db477a](https://github.com/claritylabs-inc/cl-sdk/commit/5db477a0f60a5c856e5ca73e47cd9cddf5d8481a))

## [3.0.8](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.7...v3.0.8) (2026-06-03)


### Bug Fixes

* **extraction:** avoid incidental endorsement grouping ([866a3ba](https://github.com/claritylabs-inc/cl-sdk/commit/866a3ba046f89ce6944e8958ca04187a526e4c93))

## [3.0.7](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.6...v3.0.7) (2026-06-03)


### Bug Fixes

* **extraction:** group semantic source hierarchy ([4975a51](https://github.com/claritylabs-inc/cl-sdk/commit/4975a518f4a57e0401820cdd32078b123b45fe6b))

## [3.0.6](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.5...v3.0.6) (2026-06-03)


### Bug Fixes

* group endorsements in source trees ([71c16a6](https://github.com/claritylabs-inc/cl-sdk/commit/71c16a6b273bab67166ea338dde04ebdef208d62))

## [3.0.5](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.4...v3.0.5) (2026-06-03)


### Bug Fixes

* prevent multi-endorsement source tree rollups ([f927756](https://github.com/claritylabs-inc/cl-sdk/commit/f9277568ba21a700990f3e2e07eb4187ad552cd6))

## [3.0.4](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.3...v3.0.4) (2026-06-02)


### Bug Fixes

* normalize source spans before extraction ([644cddb](https://github.com/claritylabs-inc/cl-sdk/commit/644cddb6b83283359d4f932a1e2e25d1ba3a2d89))

## [3.0.3](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.2...v3.0.3) (2026-06-02)


### Bug Fixes

* organize full source tree during extraction ([dfe8d3e](https://github.com/claritylabs-inc/cl-sdk/commit/dfe8d3e8333becdbc62cdac191390cee7f5bed4b))

## [3.0.2](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.1...v3.0.2) (2026-06-01)


### Bug Fixes

* release source tree strict schemas ([6196663](https://github.com/claritylabs-inc/cl-sdk/commit/61966636b13e4820e6012d762806b9eb5b9f5a93))

## [3.0.1](https://github.com/claritylabs-inc/cl-sdk/compare/v3.0.0...v3.0.1) (2026-06-01)


### Bug Fixes

* **release:** recover source-tree package publish ([f496a1d](https://github.com/claritylabs-inc/cl-sdk/commit/f496a1d5909c51fb6d8ac6a1ad7a5ab7b2d210c6))

# [3.0.0](https://github.com/claritylabs-inc/cl-sdk/compare/v2.0.1...v3.0.0) (2026-06-01)


* feat!: introduce source-tree extraction v3 ([28bb520](https://github.com/claritylabs-inc/cl-sdk/commit/28bb520ae956d5de511192f161b3a01ec9bf4807))


### BREAKING CHANGES

* extraction with source spans now returns sourceTree and operationalProfile as the canonical evidence layer, with typed operational projections replacing broad structured extraction as the primary runtime path.

## [2.0.1](https://github.com/claritylabs-inc/cl-sdk/compare/v2.0.0...v2.0.1) (2026-05-31)


### Bug Fixes

* **release:** publish v2.0.1 after npm tombstone ([733aed4](https://github.com/claritylabs-inc/cl-sdk/commit/733aed4c5576807d3cdcba3155f9af3b386a1ff0))

# [2.0.0](https://github.com/claritylabs-inc/cl-sdk/compare/v1.3.8...v2.0.0) (2026-05-31)


* feat!: add source-native document structure ([803e6df](https://github.com/claritylabs-inc/cl-sdk/commit/803e6df4b196b43e4694a7f5a0bc8c78f358d790))


### BREAKING CHANGES

* PolicyDocument and QuoteDocument now require documentMetadata and documentOutline.

## [1.3.8](https://github.com/claritylabs-inc/cl-sdk/compare/v1.3.7...v1.3.8) (2026-05-30)


### Bug Fixes

* **extraction:** recover row-backed coverage schedules ([2cae416](https://github.com/claritylabs-inc/cl-sdk/commit/2cae416fc6bc30706616c384eb70d8214f1e3da6))

## [1.3.7](https://github.com/claritylabs-inc/cl-sdk/compare/v1.3.6...v1.3.7) (2026-05-29)


### Bug Fixes

* flag deductible rows extracted as coverage limits ([f8014cb](https://github.com/claritylabs-inc/cl-sdk/commit/f8014cbf43f0e118c1b71726ec539785aa8145a7))

## [1.3.6](https://github.com/claritylabs-inc/cl-sdk/compare/v1.3.5...v1.3.6) (2026-05-26)


### Bug Fixes

* **extraction:** use model for referential resolution ([631faf4](https://github.com/claritylabs-inc/cl-sdk/commit/631faf4e09ba19344b7219cdeb3cd586bb1b9ac7))

## [1.3.5](https://github.com/claritylabs-inc/cl-sdk/compare/v1.3.4...v1.3.5) (2026-05-26)


### Bug Fixes

* **extraction:** keep declaration facts model-owned ([a95c2e2](https://github.com/claritylabs-inc/cl-sdk/commit/a95c2e2f2c0a9b2cac9a17325b38a8228762605f))

## [1.3.4](https://github.com/claritylabs-inc/cl-sdk/compare/v1.3.3...v1.3.4) (2026-05-26)


### Bug Fixes

* rely on model passes for numeric extraction ([fcb9a79](https://github.com/claritylabs-inc/cl-sdk/commit/fcb9a79320255359412eb5a57348597739323320))

## [1.3.3](https://github.com/claritylabs-inc/cl-sdk/compare/v1.3.2...v1.3.3) (2026-05-25)


### Bug Fixes

* **extraction:** prefer source-backed planning ([690f1b0](https://github.com/claritylabs-inc/cl-sdk/commit/690f1b0b17bfaa49f0fe6f7a5d363cd03e2ef1b9))

## [1.3.2](https://github.com/claritylabs-inc/cl-sdk/compare/v1.3.1...v1.3.2) (2026-05-25)


### Bug Fixes

* use model max output token caps ([bdcc60e](https://github.com/claritylabs-inc/cl-sdk/commit/bdcc60e687a53f181ab024139bc757c3502dc939))

## [1.3.1](https://github.com/claritylabs-inc/cl-sdk/compare/v1.3.0...v1.3.1) (2026-05-25)


### Bug Fixes

* publish core package with provenance flag ([e984f7d](https://github.com/claritylabs-inc/cl-sdk/commit/e984f7db696524c42680eb4891af3f39813a3bf6))

# [1.3.0](https://github.com/claritylabs-inc/cl-sdk/compare/v1.2.1...v1.3.0) (2026-05-25)


### Features

* make extraction source-backed for policy text ([cea75d3](https://github.com/claritylabs-inc/cl-sdk/commit/cea75d3421bcf8422376b666974263be4d6c4a19))

## [1.2.1](https://github.com/claritylabs-inc/cl-sdk/compare/v1.2.0...v1.2.1) (2026-05-17)


### Bug Fixes

* publish core package without provenance ([6056f65](https://github.com/claritylabs-inc/cl-sdk/commit/6056f65438cd6871b1ee8763d0f09bcddd9dc8a1))

# [1.2.0](https://github.com/claritylabs-inc/cl-sdk/compare/v1.1.0...v1.2.0) (2026-05-17)


### Features

* support Docling extraction inputs ([0a3f976](https://github.com/claritylabs-inc/cl-sdk/commit/0a3f9768086ce604808582e8cf8b657de09862b5))

# [1.1.0](https://github.com/claritylabs-inc/cl-sdk/compare/v1.0.3...v1.1.0) (2026-05-11)


### Features

* add task-aware model callback metadata ([f159d7e](https://github.com/claritylabs-inc/cl-sdk/commit/f159d7e2aa978cabca5412470f81f97e2b65c401))

## [1.0.3](https://github.com/claritylabs-inc/cl-sdk/compare/v1.0.2...v1.0.3) (2026-05-09)


### Bug Fixes

* support zod 4 record metadata schemas ([bf80f8e](https://github.com/claritylabs-inc/cl-sdk/commit/bf80f8ea3a4482c031d475176a44398a627b8edd))

## [1.0.2](https://github.com/claritylabs-inc/cl-sdk/compare/v1.0.1...v1.0.2) (2026-05-09)


### Performance Improvements

* speed up extraction pipeline ([532063e](https://github.com/claritylabs-inc/cl-sdk/commit/532063ee363a4538d26523ab774f9f6855f5a9b9))

## [1.0.1](https://github.com/claritylabs-inc/cl-sdk/compare/v1.0.0...v1.0.1) (2026-05-08)


### Bug Fixes

* publish installable v1.0.1 packages ([0766768](https://github.com/claritylabs-inc/cl-sdk/commit/0766768972490f62fc3768730c330cefb52ed7c4))

# [1.0.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.18.0...v1.0.0) (2026-05-08)


* fix!: publish core sdk as v1 ([f8fd25d](https://github.com/claritylabs-inc/cl-sdk/commit/f8fd25dcef2c4496331d6b91d1030b3fc64924b9))


### BREAKING CHANGES

* release automation now treats breaking changes as major releases so @claritylabs/cl-sdk publishes the 1.0.0 line.

# [0.18.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.17.1...v0.18.0) (2026-05-08)


* feat!: release source-grounded v1 workflows ([725c64d](https://github.com/claritylabs-inc/cl-sdk/commit/725c64db196de6ae6bd061d96810d7a659cef119))


### BREAKING CHANGES

* promote @claritylabs/cl-sdk and @claritylabs/cl-sdk-docs from 0.x to 1.0.0 with source-grounded extraction, query, application, PCE, and case workflow APIs.

# [1.0.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.17.1...v1.0.0) (2026-05-08)


### Major Release

CL SDK 1.0.0 is the first stable release line. It expands the package from extraction-centric primitives into source-grounded insurance workflows for extraction, query, application processing, policy change endorsements, and reusable case state.


### Features

* add source grounding primitives: `SourceSpan`, `SourceChunk`, `SourceStore`, `SourceRetriever`, source builders, chunking, deterministic evidence ordering, and `MemorySourceStore`
* support extraction source spans through `extract(pdfBase64, documentId, { sourceSpans })`, page-filtered extractor context, derived `sourceChunks`, and optional `sourceStore` persistence
* add source-aware extraction grounding and quality checks for weak evidence, unresolved referential values, missing provenance, and placeholder-style outputs
* add performance reporting and model budget resolution through model capability metadata and per-task budget constraints
* add source-span retrieval support to the query pipeline alongside document lookup, vector chunks, conversation history, and multimodal attachments
* add application source grounding for PDF field evidence and reply source span IDs
* add policy change endorsement workflows with request normalization, evidence collection, validation, execution mode selection, missing-info replies, submission packets, and quality reports
* add shared case workflow primitives for quoted evidence validation, missing-info merging, stable IDs, proposal scoring, and packet artifacts
* update the docs package with v1 migration, source grounding, PCE, case workflow, API, storage, and quality documentation


### BREAKING CHANGES

* package versions move from 0.x to 1.0.0 for `@claritylabs/cl-sdk` and `@claritylabs/cl-sdk-docs`
* hosts should preserve richer provider options when present: `sourceSpans` and `sourceChunks` may now be passed in addition to existing `pdfBase64`, `images`, and `attachments`
* extraction consumers should account for broader `ExtractionResult` output: `sourceSpans`, `sourceChunks`, and `performanceReport`


## [0.17.1](https://github.com/claritylabs-inc/cl-sdk/compare/v0.17.0...v0.17.1) (2026-04-26)


### Bug Fixes

* **docs-pkg:** sync release documentation ([ea32b7b](https://github.com/claritylabs-inc/cl-sdk/commit/ea32b7b0ab825bb17bdb9e98dca3b6ea31901588))

# [0.17.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.16.2...v0.17.0) (2026-04-26)


### Features

* improve insurance extraction completeness ([c3b7776](https://github.com/claritylabs-inc/cl-sdk/commit/c3b77764d9285c7010f99ce63c996a8fcedc8941))

## [0.16.2](https://github.com/claritylabs-inc/cl-sdk/compare/v0.16.1...v0.16.2) (2026-04-23)


### Bug Fixes

* **prompts/agent:** prefer administrator/MGA over carrier in policy references ([6143412](https://github.com/claritylabs-inc/cl-sdk/commit/61434123f00f953742ca6eec170d34775d2692e0))

## [0.16.1](https://github.com/claritylabs-inc/cl-sdk/compare/v0.16.0...v0.16.1) (2026-04-22)


### Bug Fixes

* **ci:** use npm install for mcp package since it has no lockfile ([aaa911a](https://github.com/claritylabs-inc/cl-sdk/commit/aaa911ac220101f89e04358136bb466ed9e6a506))

# [0.16.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.15.0...v0.16.0) (2026-04-21)


### Features

* support memory-efficient Files API for PDF input ([c163e59](https://github.com/claritylabs-inc/cl-sdk/commit/c163e5902bba69183d3ff53d594c457ced28aac9))

# [0.15.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.14.2...v0.15.0) (2026-04-14)


### Bug Fixes

* improve home policy classification to distinguish HO-3, HO-4, HO-5 ([86a7117](https://github.com/claritylabs-inc/cl-sdk/commit/86a71176e40fa8581cb252c367a5a055822d670a))


### Features

* resolve referential coverage limits by looking up referenced sections ([5d20a0c](https://github.com/claritylabs-inc/cl-sdk/commit/5d20a0c5cca03491fe388084e36286d9cb6ac09a))

## [0.14.2](https://github.com/claritylabs-inc/cl-sdk/compare/v0.14.1...v0.14.2) (2026-04-14)


### Bug Fixes

* strip negative signs from premium and totalCost values ([c6d571f](https://github.com/claritylabs-inc/cl-sdk/commit/c6d571fac82964f397084e9708996a257c0c0194))

## [0.14.1](https://github.com/claritylabs-inc/cl-sdk/compare/v0.14.0...v0.14.1) (2026-04-14)


### Bug Fixes

* guard array fields in chunkDocument to prevent .map() crashes on non-array values ([377a678](https://github.com/claritylabs-inc/cl-sdk/commit/377a67857f585abbf3af7ff6708b02ec6dcb1a83))

# [0.14.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.13.1...v0.14.0) (2026-04-13)


### Features

* comprehensive RAG chunking for all extracted document data ([55116bb](https://github.com/claritylabs-inc/cl-sdk/commit/55116bb53e200ddea76402e1fbb769df2afc1ee3))

## [0.13.1](https://github.com/claritylabs-inc/cl-sdk/compare/v0.13.0...v0.13.1) (2026-04-13)


### Bug Fixes

* deduplicate supplementary facts against already-extracted structured data ([9cccdf0](https://github.com/claritylabs-inc/cl-sdk/commit/9cccdf0c9f40ae96f0deb5b23733b4189551d7cd))

# [0.13.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.12.0...v0.13.0) (2026-04-13)


### Features

* add hidden supplementary fact extraction pass ([8db7245](https://github.com/claritylabs-inc/cl-sdk/commit/8db7245dbb87b5845bec903151d2cc30e06d610b))

# [0.12.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.11.0...v0.12.0) (2026-04-13)


### Features

* add multimodal query attachment support ([7d3ec7f](https://github.com/claritylabs-inc/cl-sdk/commit/7d3ec7fbfc8282012ec6882f82b2471434ba89fb))

# [0.11.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.10.3...v0.11.0) (2026-04-13)


### Features

* add declarations-to-schema promotion pass and summary generation ([2a92461](https://github.com/claritylabs-inc/cl-sdk/commit/2a924619845542a6263e0fb8aa6703450a97c809))

## [0.10.3](https://github.com/claritylabs-inc/cl-sdk/compare/v0.10.2...v0.10.3) (2026-04-13)


### Bug Fixes

* broaden section-aware extraction planning and preserve limit types ([b0b0aed](https://github.com/claritylabs-inc/cl-sdk/commit/b0b0aed433b486f36f0fc762cbfdfee2e44aa249))

## [0.10.2](https://github.com/claritylabs-inc/cl-sdk/compare/v0.10.1...v0.10.2) (2026-04-13)


### Bug Fixes

* trigger docs and mcp publish workflows after releases ([3022b5e](https://github.com/claritylabs-inc/cl-sdk/commit/3022b5e2e311548539871fc1a7629ed17b222abc))

## [0.10.1](https://github.com/claritylabs-inc/cl-sdk/compare/v0.10.0...v0.10.1) (2026-04-13)


### Bug Fixes

* trigger release for exclusion reconciliation ([82a4a16](https://github.com/claritylabs-inc/cl-sdk/commit/82a4a1631baac73a58412946827b8c9ee6f3b479))

# [0.10.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.9.0...v0.10.0) (2026-04-12)


### Bug Fixes

* use require('fs') for version extraction in CI workflows ([c890762](https://github.com/claritylabs-inc/cl-sdk/commit/c890762eb87f0a32cf8a213e70e72f94a4d5fb5e))


### Features

* migrate docs to npm package, add quality gates, form inventory ([d37ba95](https://github.com/claritylabs-inc/cl-sdk/commit/d37ba95e048e7054a9ec4e11fdd2fcf821ea1183))

# [0.9.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.8.1...v0.9.0) (2026-04-12)


### Features

* strengthen extraction planning and review ([19a38c6](https://github.com/claritylabs-inc/cl-sdk/commit/19a38c60d3351188bd4e94e326f7efcda2d242b8))

## [0.8.1](https://github.com/claritylabs-inc/cl-sdk/compare/v0.8.0...v0.8.1) (2026-04-12)


### Bug Fixes

* pass PDF content through extraction callbacks ([cc4df91](https://github.com/claritylabs-inc/cl-sdk/commit/cc4df91f70b342b10941e8f42f6cf04d4746ea24))

# [0.8.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.7.5...v0.8.0) (2026-04-12)


* fix!: pass PDF content to model via providerOptions ([0dcac5c](https://github.com/claritylabs-inc/cl-sdk/commit/0dcac5c4c82d566467be42aecf2efae87a284b3a))


### BREAKING CHANGES

* Consumer generateObject callbacks must now handle
providerOptions.pdfBase64 and/or providerOptions.images by including
them as multi-part message content when calling the AI provider.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

## [0.7.5](https://github.com/claritylabs-inc/cl-sdk/compare/v0.7.4...v0.7.5) (2026-04-12)


### Bug Fixes

* improve classification reliability and prevent silent fallback to "other" ([c966fa5](https://github.com/claritylabs-inc/cl-sdk/commit/c966fa569049d9dd24e06916df8c4e2f271eb84d))

## [0.7.4](https://github.com/claritylabs-inc/cl-sdk/compare/v0.7.3...v0.7.4) (2026-04-12)


### Bug Fixes

* align extractor schemas with document types and preserve describe metadata ([e6b8f74](https://github.com/claritylabs-inc/cl-sdk/commit/e6b8f744973b61ce3271f7e33d44514896d3dcc0))

## [0.7.3](https://github.com/claritylabs-inc/cl-sdk/compare/v0.7.2...v0.7.3) (2026-04-12)


### Bug Fixes

* auto-transform schemas for strict structured output compatibility ([ed29a72](https://github.com/claritylabs-inc/cl-sdk/commit/ed29a72717236bf40fe3791b136e7a39d3bfe61c))

## [0.7.2](https://github.com/claritylabs-inc/cl-sdk/compare/v0.7.1...v0.7.2) (2026-04-12)


### Bug Fixes

* retry on transient provider errors (grammar timeout, 5xx, overloaded) ([104ef3f](https://github.com/claritylabs-inc/cl-sdk/commit/104ef3fc7db41b1f12b7ff4739a814c430b5cdf8))

## [0.7.1](https://github.com/claritylabs-inc/cl-sdk/compare/v0.7.0...v0.7.1) (2026-04-12)


### Bug Fixes

* replace z.record() in declarations extractor schema ([d57adf5](https://github.com/claritylabs-inc/cl-sdk/commit/d57adf52c36e9111b4e6a1f1d25d7a913d9d01da))

# [0.7.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.6.0...v0.7.0) (2026-04-12)


### Bug Fixes

* replace z.record() with array schemas for structured output compatibility ([e2f9828](https://github.com/claritylabs-inc/cl-sdk/commit/e2f9828fac8df5ccda3447cb9cf858ec4dc10179))


### Features

* add safeGenerateObject wrapper and pipeline checkpoint system ([206c766](https://github.com/claritylabs-inc/cl-sdk/commit/206c766989bdbbf9fd44451d289b62b25a0e77f9))

# [0.6.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.5.0...v0.6.0) (2026-04-12)


### Features

* add post-extraction markdown formatting pass ([964c1d1](https://github.com/claritylabs-inc/cl-sdk/commit/964c1d1db33e667e01c2a78a6598f7d2fa2f1c60))

# [0.5.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.4.0...v0.5.0) (2026-04-12)


### Bug Fixes

* **ci:** rename workflow to publish.yml to match npm trusted publisher config ([192d034](https://github.com/claritylabs-inc/cl-sdk/commit/192d034ef130491475b8560be62e0ffa9499897e))


### Features

* add application processing pipeline with persistent state and vector backfill ([45cd487](https://github.com/claritylabs-inc/cl-sdk/commit/45cd487f6ade472347856b8f1e888a81e300bc11))

# [0.4.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.3.1...v0.4.0) (2026-04-12)


### Features

* add query agent pipeline with citation-backed provenance ([9b65b76](https://github.com/claritylabs-inc/cl-sdk/commit/9b65b767cf29dc94357773413da2d57fbd52013f))

# [0.3.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.2.1...v0.3.0) (2026-04-12)


* feat!: merge v6 agentic refactor to master ([792ca72](https://github.com/claritylabs-inc/cl-sdk/commit/792ca72127a9a246da55cfd68be63c73c9fd8df8))
* feat!: new barrel exports for v6 — remove all v5 deprecated exports ([8280e0c](https://github.com/claritylabs-inc/cl-sdk/commit/8280e0c5d625a27e99bc1342aa0296d065c33a3c))
* feat!: remove v5 source files — types/, pipeline.ts, monolithic prompts, deprecated exports ([fcd8c22](https://github.com/claritylabs-inc/cl-sdk/commit/fcd8c22136f07c3fb7477b94f1453b6494fb8380))


### Features

* add coordinator prompts — classify, plan, review ([3917f4e](https://github.com/claritylabs-inc/cl-sdk/commit/3917f4e8cc848560a4c0d32690f4cb19ab56eab3))
* add document chunking for vector retrieval + chunk types ([e672870](https://github.com/claritylabs-inc/cl-sdk/commit/e6728705bf010f834ca17dbca11307cdd1407a0d))
* add document type templates for agentic extraction ([2c261f6](https://github.com/claritylabs-inc/cl-sdk/commit/2c261f63dcf7e70ae80cd69f48ebebb00a229124))
* add focused extractor prompts — split monolithic extraction prompt into 11 modules ([b026dcb](https://github.com/claritylabs-inc/cl-sdk/commit/b026dcb67c6686ec3cbba0379f4e48897225c715))
* add storage interfaces + SQLite reference implementation ([9078792](https://github.com/claritylabs-inc/cl-sdk/commit/9078792f20ed041e7c1477bf2fad0acd56e891a0))
* migrate agent, application, and intent prompts — split application.ts into modules ([eb06447](https://github.com/claritylabs-inc/cl-sdk/commit/eb064472d5cc5e09c90278a3c54ee0c7e88a3eb5))


### BREAKING CHANGES

* Complete v6 rewrite with new API

- Remove ai SDK peer dependency (now provider-agnostic callbacks)
- New peer deps: pdf-lib, zod
- New extraction pipeline: coordinator/worker pattern with agentic review
- Provider-agnostic: works with any LLM provider via simple callbacks
- Add Zod schemas for all types (23 declaration types as discriminated union)
- Add storage interfaces with SQLite reference implementation
- Add document chunking for vector retrieval
- New exports: createExtractor, chunkDocument, storage interfaces
- Remove old exports: extractFromPdf, classifyDocumentType, etc.
- Version bumped to 0.3.0

The old 6.0.0 npm version was from an incorrect release and is now deprecated.
* All v5 modules are removed. Consumers must use v6 APIs.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
* All v5 exports from types/, pipeline.ts, and legacy
prompts are removed. Consumers must migrate to v6 APIs.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

## [0.2.1](https://github.com/claritylabs-inc/cl-sdk/compare/v0.2.0...v0.2.1) (2026-04-12)


### Bug Fixes

* trigger patch release for README update ([f67d463](https://github.com/claritylabs-inc/cl-sdk/commit/f67d463b88d33f3dba5a275388bc61ee38fcf9bb))

# [0.2.0](https://github.com/claritylabs-inc/cl-sdk/compare/v0.1.0...v0.2.0) (2026-04-12)


### Documentation

* fix all documentation to match SDK v0.1.0 API ([0e6b23e](https://github.com/claritylabs-inc/cl-sdk/commit/0e6b23ef8af7491beaf7abc52595107a2bc39b6a))


### BREAKING CHANGES

* Documentation now correctly reflects that models is required

- Fix models parameter from optional to required in all option types
- Remove non-existent createDefaultModelConfig() references
- Remove non-existent SONNET_MODEL and HAIKU_MODEL constants
- Fix metadata token limit to 16384 (was 4096)
- Add missing pdfContentFormat, convertPdfToImages, tokenLimits fields
- Fix enrichSupplementaryFields signature
- Update all quickstart examples with createUniformModelConfig
- Rewrite models.mdx to explain models is required
- Fix application prompt function signatures
- Mark MODEL_TOKEN_LIMITS as deprecated
- Update changelog for v0.2.0 and version reset

# Changelog

All notable changes to this project will be documented in this file.

## v0.1.0 — 2026-04-11

Version reset. All prior versions (1.x through 6.x) are deprecated. The SDK will remain below 1.0.0 until official launch.

### Current Features

- Document classification (`classifyDocumentType`)
- PDF extraction pipeline (`extractFromPdf`, `extractQuoteFromPdf`)
- Provider-agnostic model configuration via Vercel AI SDK `LanguageModel` instances
- Composable agent prompt system (`buildAgentSystemPrompt`)
- Platform and intent model for multi-channel agents
- PDF operations (AcroForm fill, text overlay, page splitting)
- Comprehensive insurance type system (42 policy types, declarations, coverages)
- Rate-limit retry with exponential backoff
- Parallel chunk extraction with configurable concurrency
- Token usage tracking via `onTokenUsage` callback
- Context key mapping for policy-to-application auto-fill
- Native PDF file support with `convertPdfToImages` fallback

## Historical Versions (Deprecated)

Versions 1.0.0 through 6.0.0 were pre-release development versions that have been deprecated. They should not be used.
