# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/), and the project follows
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.37.1] - 2026-12-18

### Changed
- **Contributor workflow**: rebasing no longer stops on `CHANGELOG.md` conflicts; check your entry
  afterwards. GitHub's PR page still reports them.

### Fixed
- **`vk install --server`** skips refused uploads and frees the pool on release or after 60 seconds without upload progress. ([#175](https://github.com/ddikman/verikun/issues/175))
- **iOS simulator screenshots** work on simulators with several displays (iPhone Duo), capturing the
  display the app is on, folded or unfolded.

## [0.37.0] - 2026-11-27

### Added
- **`vk ai`** strips human-only frontmatter notes before compiling and caching tests or shared fragments. ([#130])
- **`vk device set download-limit=256kbps`** caps download speed on Android 13+, verified against
  the limiter Android installs; adds no latency. Older Android and iOS exit `3`.

[#130]: https://github.com/ddikman/verikun/issues/130

## [0.36.0] - 2026-11-12

### Added
- **`vk install --url`** lets an authorized Android server download an APK over HTTP(S), with optional `--sha256`, bounded retries, and progress logs.

## [0.35.0] - 2026-10-30

### Added
- **`vk ai --model claude-cli`** compiles and repairs through your logged-in Claude Code CLI
  (`claude auth login`), ignoring any exported `ANTHROPIC_API_KEY`; reported cost `$0`.

### Changed
- **Contributor docs**: outside contributors leave the version alone and add their entry under
  `## [Unreleased]`; only owners and members of the repository bump it.

## [0.34.0] - 2026-10-24

### Added
- **`vk doctor --restart-adb`** restarts a leaking adb server (macOS) unless another job or process
  uses adb, which it names instead. `VERIKUN_NO_ADB_RECYCLE` opts out. ([#161])
- **`vk doctor --restart-adb`** restarts a given server once at most if the violations come straight
  back, and suggests `ADB_LIBUSB=1`. ([#161])

### Changed
- **Skill**: an agent runs `vk doctor --restart-adb` itself when doctor reports the adb leak, instead
  of asking the user to run `adb kill-server`. ([#161])
- **Device-drop errors** (transport lost, no device attached) on a leaking macOS host name the leak
  and the restart command. ([#161])

[#161]: https://github.com/ddikman/verikun/issues/161

## [0.33.0] - 2026-10-13

### Fixed
- **`vk ai`**: a compiled plan the validator rejects gets one guided recompile; a second rejection
  fails at compile with exit `1`, not `Unexpected error` exit `3`. ([#158])
- **`vk ai` cost** now counts compiles the validator rejected; a refused or truncated response
  still counts as zero. ([#158])

### Changed
- **`vk ai` plans**: a `when` branch may have an empty body ("expected, nothing to do"), and a
  command leaf restating the loop after it is dropped. ([#158])
- **`vk suite`** reports a failed compile as `FAIL at compile`, not `FAIL at run`; `--retries`
  still retries it, unless it hit the cost ceiling. ([#158])
- **`vk ai --json`** returns a result document for a failed compile (`failure.where: "compile"`,
  `costUsd`), not an error document. ([#158])

[#158]: https://github.com/ddikman/verikun/issues/158

## [0.32.0] - 2026-10-03

### Added
- **Docs site** links unfurl with a social card image built from the illustration.

### Changed
- **Docs site** publishes a single `sitemap.xml`.
- **Server recovery diagrams**: keep the overview in the pull request instead of unused docs files.
- **`vk server`**: fork one executor per device; confirmed failures kill its process group, including blocked adb/idb children.
- **`vk server`**: supervise device health and readmit every pool; typed loss reruns free. Disable supervision with `VERIKUN_NO_DEVICE_WATCH`.
- **Remote leases**: acquire after compilation; heartbeat holds, FIFO admission, and lease-end setting restoration release abandoned clients.
- **Remote installs**: gate dealing by build SHA; return after first-success grace while failed targets catch up.
- **`vk suite`**: use lanes at every remote capacity, bench local failures, and preserve archives with explicit JSON outcomes.
- **Docs site and README** show the new verikun logo and an animated illustration, with light and
  dark variants.
- **Docs site** primary color is now black, off-white in dark mode.

### Fixed
- **Docs site** favicon no longer 404s; it shows the logo.
- **Android actions**: surface device-shell failures and retry safe transport loss once; failed liveness confirmation opens a circuit breaker.
- **Remote deadlines**: use native HTTP timers and keep draining executors out of dealing; any nonempty `VERIKUN_NO_ADB_RECYCLE` disables restart.

### Removed
- **Remote clients and servers**: upgrade both to versions supporting held leases and server-owned device health.
- **Remote leases**: remove no-hold acquisition, implicit execution leases, five-minute takeover, and support for peers without holds and supervision.
- **Remote RPC**: remove `evicted` and `deviceChanged` response fields; typed errors identify device loss.
- **Suite children**: remove verdict inference for JSON without `outcome`; same-build results must supply it.

## [0.31.0] - 2026-09-27

### Fixed
- **`vk text`** no longer re-taps a field that already has focus, which let SwiftKey drop the whole
  value while `text` exited `0`. ([#151])

### Changed
- **`vk text` on Android** reads the field back, retypes once, and exits `1` if the value is still
  missing; use `tap` + `type` for fields that reformat input. ([#151])

[#151]: https://github.com/ddikman/verikun/issues/151

## [0.30.0] - 2026-09-26

### Fixed
- **`vk suite --server`** waits for a free device instead of failing tests that never got one, and
  a waiting lane resumes when the pool recovers. ([#147])

### Added
- **`vk suite --server`** re-runs a test whose device left the pool mid-run without spending a
  retry, up to twice; needs the matching `vk server`. ([#147])
- **`VERIKUN_SUITE_DEVICE_WAIT_MIN`** (default `10`) caps how long a pooled suite waits when no lane
  gets a device, busy pools included, then exits `3`; `0` fails fast. ([#147])

### Changed
- **`--json` errors** name a refused `vk server` lease `NoFreeDeviceError` and an evicted run
  `RunEvictedError` in `errorKind`; exit codes are unchanged. ([#147])
- **`vk ai --json`** reports a run whose device left the pool as an environment abort with
  `evicted: true` and its report, instead of a bare error. ([#147])

[#147]: https://github.com/ddikman/verikun/issues/147

## [0.29.1] - 2026-09-26

### Fixed
- **`vk ai`** no longer guesses `id:` selectors; an element the test names only by label compiles
  to `text:` — write the id into the test to pin it. ([#148])

[#148]: https://github.com/ddikman/verikun/issues/148

## [0.29.0] - 2026-09-16

### Changed
- **`vk install`** (Android) allows a version downgrade by default (`adb install -d`),
  instead of failing with `INSTALL_FAILED_VERSION_DOWNGRADE`, when the build is debuggable.

## [0.28.1] - 2026-09-15

### Fixed
- **`vk install --server`** sheds a pooled device whose install stalls, while the client now
  honors its 15-minute request budget. ([#143])

### Changed
- **Docs rule**: a bug fix is changelog-only; `docs/` changes only when a contract moves or a page
  went false. ([#140])

[#140]: https://github.com/ddikman/verikun/issues/140
[#143]: https://github.com/ddikman/verikun/issues/143

## [0.28.0] - 2026-09-14

A device that has gone now leaves a pooled `vk server` instead of being dealt out until
somebody notices.

### Fixed
- **`vk server --devices`** drops a device that is gone from the pool instead of dealing it
  forever; the sweep readmits it when it returns. ([#139])
- **`vk install --server`** exits `0` when some pooled devices take the build, naming the rest
  as `skipped`; only a build that fails everywhere is an error. ([#139])
- **A `--server` call that outlives Node's 300s fetch ceiling** now says so, and says the clock
  was the client's, instead of a bare `fetch failed` the suite read as a dead device. ([#139])

### Changed
- **`/v1/health` `capacity` can now drop mid-job** on a pooled server, to `0`. A plain
  `vk server` still keeps its only device and answers with that device's own error. ([#139])
- **`POST /v1/install`** answers `200 {devices, skipped}` where it used to answer `500` on a
  partial failure. Older clients see a success with an unknown field. ([#139])

[#139]: https://github.com/ddikman/verikun/issues/139
## [0.27.1] - 2026-09-14

A hierarchy read the device killed is now waited out instead of ending the test.

### Fixed
- **Hierarchy reads** ride out a dump the device killed, for the caller's full wait budget,
  instead of aborting after three fast retries. ([#137])
- **`assert --gone` / `wait --gone`** no longer count a killed read as an absence; a window of
  only killed reads exits `3` instead of reporting a miss. ([#137])

### Changed
- **A killed dump** names memory pressure and is never failed over or retired — the device is
  busy, not broken. ([#137])

[#137]: https://github.com/ddikman/verikun/issues/137

## [0.27.0] - 2026-09-13

### Added
- **`vk doctor`** warns when the host's adb server has leaked USB handles, naming the restart that fixes it.
- **`vk server`** restarts a rotted adb server while idle; `VERIKUN_NO_ADB_RECYCLE=1` opts out.

### Changed
- **Docs**: every page trimmed to what a reader needs; history and design rationale removed, gotchas kept, open issues linked.

## [0.26.3] - 2026-09-11

A `vk ai` test's description is no longer compiled into steps of its own.

### Fixed
- **`vk ai`** no longer compiles a title or description above an `@include` as a test of its
  own, inventing steps that then ran first. ([#133])

[#133]: https://github.com/ddikman/verikun/issues/133

## [0.26.2] - 2026-09-10

Android hierarchy reads no longer mistake a sheet's or dialog's barrier for an empty screen.

### Fixed
- **Android hierarchy reads** re-read a tree holding only a sheet's or dialog's barrier before
  trusting it, `vk ui` included; a barrier that persists still misses. ([#131])

### Changed
- **Selector misses** (`tap`, `find`, `assert`, `wait`) name a modal barrier that was all the read
  could see, instead of "never appeared". ([#131])

[#131]: https://github.com/ddikman/verikun/issues/131

## [0.26.1] - 2026-09-07

Fixes a `vk ai` run dying when the app is redrawing at the moment a guard checks the screen.

### Added
- **`errorKind` on every `vk server` error response**: a device error keeps its class over the
  wire, not only on `/v1/exec`. Absent from older servers. ([#80])

### Fixed
- **`vk ai` guards** now ride out a transient "no window" for up to 10s instead of aborting the
  run. A bare `vk ui` still exits `3`. ([#80])

### Changed
- **"No window to read"** now names a busy main thread mid-transition as a cause, and no longer
  suggests a command that waits. ([#80])

[#80]: https://github.com/ddikman/verikun/issues/80

## [0.26.0] - 2026-09-05

Runs a suite across a pool of devices, and shares prose between tests with `@include`.

### Added
- **`vk suite --devices a,b` / `--servers u1,u2`**: run tests across a device pool, next free
  device takes the next test. One merged report. ([#39])
- **`vk suite --server`**: sizes itself automatically from a pooled server's capacity — one URL,
  one secret, unchanged CI line. ([#39])
- **`vk server --devices all | all-android | all-ios | a,b`**: serve several devices from one
  address, one lease per run. ([#39])
- **`vk suite --devices all | all-android | all-ios`**: same spelling as `vk server --devices`. ([#39])
- **`vk suite --concurrency n`**: cap how many devices run at once, below the pool's size. ([#39])
- **`vk suite --max-suite-cost-usd n`**: stop the suite once total model spend crosses it
  (exit `1`). Off by default. ([#39])
- **`vk ai --reset-app <id>`**: clear (iOS: force-stop) the app before the first step, on the run's
  own device.
- **`VERIKUN_LANE`**: moves the active run to `./.verikun/run-<lane>/` so concurrent tests in one
  working directory don't delete each other's state.
- **`POST /v1/lease`** and `capacity` / `devices` on `/v1/health`: which device a run token holds,
  and how many the server has.
- **`@include <path>`** in a `vk ai` test inlines another file's prose, so a shared preamble
  lives in one place. Paths resolve relative to the including file. ([#112])
- **`vk server --log-file <path|off>`** writes a rotating server log, on by default at
  `~/.verikun/logs/server-<port>.log`. `VERIKUN_LOG_FILE` sets the same value.
- **`vk server`** re-adopts pooled devices that come back, sweeping every 60s with backoff.
- **`/v1/health`** reports `degraded`: pool members still serving but dealt last.
- **`VERIKUN_NO_PLAN_LOCK=1`** turns off plan-compile locking, restoring the previous
  compile-in-parallel behaviour. ([#117])
- **`VERIKUN_NO_COMPILE_CHECK=1`** turns off the `vk ai` compile-coverage check, restoring
  the previous accept-anything behaviour. ([#127])
- **`planSteps`** in a suite manifest row and `vk ai --json`: the plan's compiled size, next
  to `steps` (what executed). ([#127])

### Changed
- **Suite manifest**: adds `totals.wallClockMs`, `concurrency` and a per-test `device`.
  `totals.durationMs` is unchanged but is now labelled device time. `schemaVersion` stays `1`.
- **`vk install --server`** installs on **every** device of a pooled server, not one.
- **Release workflow**: a prerelease tag takes its GitHub release notes from the version it is a candidate for (`v1.0.0-rc.1` → `## [1.0.0]`).
- **`vk suite --devices`**: file order no longer sequences tests, and longest-first ordering is
  taken from the previous run's manifest. A serial suite is unchanged. ([#39])
- **`vk server --devices`**: `/v1/devices/{start,restart,stop}` answer `403` on a pool — there is
  no single device to act on. `--ensure-device` is likewise refused with `--devices`.
- **`vk suite --devices` with `--server`** is a usage error (exit `2`): it would have tested local
  devices and reported green.
- **`vk suite --servers u1,u2`**: opens one lane per device each server has, not one per URL.
- **`vk server`**: a lease is broken only when another run needs that device, so a paused run
  keeps its own phone.
- **`--json` errors** carry `errorKind`, the error's class, so a caller need not match on message
  text.
- **`vk server --devices all`** and failover prefer virtual devices, so neither enlists an attached
  phone unasked.
- **`vk server` failover on a pool**: a failed device is quarantined and a healthy one takes its
  place, so capacity holds. ([#39], [#99])
- **`vk suite`** skips `_`-prefixed `*.md` — those are shared fragments, not tests. ([#112])
- **`vk ai`** compiles each chunk of an `@include`d test separately and caches it, so shared
  prose is compiled once across a suite. ([#112])
- **`vk suite`** lanes now wait for a shared `@include` fragment's first compile instead of
  each paying for one. ([#117])
- **`vk server`** demotes a failing pooled device instead of dropping it, so capacity no
  longer ratchets down and never recovers.
- **`vk server`** deals leases healthy-first, then least-recently-used, instead of first-fit.
- **`vk server`** no longer blames a device when the probe itself fails for a host reason.
- **`vk server`** keeps the pool intact when an install fails on every device — the build is
  the suspect, not the phones.
- **`vk server`** logs error bodies, run tokens, leased serials and every lease eviction.
- **`vk install`** (Android) removes a differently-signed build of the same package and retries,
  instead of failing. Its app data is lost; stderr says so. ([#96])
- **`VERIKUN_CLAIM_TTL_MIN`** now also paces a parallel suite's claim heartbeat — a quarter of
  the window, capped at 60s — so a short TTL no longer races it.
- **Contributor docs**: rules stated once, with the history left to the docs site; the companion
  notes no longer describe it as a prototype.
- **Docs site**: the contracts, core-principles, plan-engine and AI-plans pages state each rule
  once and link the page that owns the detail.
- **Docs site**: shorter remote-device, troubleshooting and cost guides; global flags now live on
  the Commands page — the standalone page is gone.

### Fixed
- **`--server` runs no longer fail with `fetch failed`** when a step follows a pause longer
  than 5s, such as a cold compile.
- **`--server` screenshots and failure evidence** are no longer corrupted in the archived report.
- **`vk ai`** rejects a compile that covers only the start of its test, instead of caching
  and replaying the short plan as a pass. Exit `1`. ([#127])
- **`vk ai`** no longer seeds a new compile from a cached plan that is itself truncated. ([#127])
- **`vk server`** terminates a worker that stops answering, instead of holding its lease
  forever while health still advertises the device.

[#39]: https://github.com/ddikman/verikun/issues/39
[#96]: https://github.com/ddikman/verikun/issues/96
[#112]: https://github.com/ddikman/verikun/issues/112
[#117]: https://github.com/ddikman/verikun/issues/117
[#127]: https://github.com/ddikman/verikun/issues/127

## [0.25.1] - 2026-08-21

### Changed
- **`vk device prep`**: gives the display a 1-minute timeout instead of keeping it lit forever; `--no-sleep-when-idle` keeps the old behaviour. ([#101])
- **`vk batch|ai|suite`**: no longer switch a prepped device's display off at teardown — it now sleeps by itself.
- **`vk tap|type|key|swipe|screenshot`**: wake a sleeping display first; an injected tap on a dozing screen did nothing and exited `0`.

### Added
- **`vk device prep`**: warns when a device that will now sleep is behind a PIN/pattern lock.

[#101]: https://github.com/ddikman/verikun/issues/101

## [0.25.0] - 2026-08-21

### Added
- **`vk server`**: moves to another attached healthy device when the bound one fails; only a pinned `--device` disables it. ([#99])
- **`vk server --allow-failover[=serials]`**: re-enable failover on a pinned server, and bound where it may go.
- **`vk server --no-failover`** / **`VERIKUN_NO_FAILOVER`**: disable failover outright.
- **`/v1/health`**: adds `failoverEnabled` and `quarantined`, so a client can see which devices the server ruled out.
- **`vk install --server`**: reports the device the build landed on when it differs from the one bound.

### Changed
- **`vk install --server`**: a device-attributable install failure retries on another healthy device.
- **`/v1/exec`**, **`/v1/elements`**: report `deviceChanged` when the server moved device; the failing step is never replayed.

### Fixed
- **`/v1/logs`**: served the startup device's logs after a rebind instead of the bound device's.
- **`/v1/health`**: reported the startup device's read path after a rebind.

[#99]: https://github.com/ddikman/verikun/issues/99

## [0.24.0] - 2026-08-20

### Added
- **`vk device prep`**: prepare a test device once — animations off, display awake, DND on, doze off.
- **`vk device prep --revert`**: restore what prep changed, from a host-global snapshot that outlives the run.
- **`vk device prep --dry-run`**: show each knob's current and target value without writing.
- **`vk device set animations|screen-timeout|dnd|doze`**: four new keys, each verified by readback.
- **`vk key sleep` / `vk key wakeup`**: directional screen keys; `power` remains a toggle.
- **`vk doctor`**: reports whether the device is prepared and whether it has a screen lock.
- **Docs site**: a `Cost & budget` reference page — when a model is called, the estimate formula,
  and that `--max-cost-usd` is per test, not per suite. ([#94])

### Changed
- **`vk doctor --fix`**: now an alias for `device prep`, so a physical device must be named with `--device`.
- **`vk doctor`**: read-only without `--fix`; it no longer writes animation scales directly.
- **`vk batch|ai|suite`**: put a prepped device to sleep on teardown; `--no-sleep-when-idle` opts out.

### Fixed
- **UI reads**: a locked device returned the lock screen as a successful dump; now woken, unlocked if
  the lock is a swipe, else exit `3` naming it.
- **Docs site**: the `vk ai` cost line was printed in a format the CLI never emitted.

[#94]: https://github.com/ddikman/verikun/issues/94

## [0.23.0] - 2026-08-17

### Added
- **`npm run docs` / `docs:install` / `docs:build`**: run the documentation site from the repo
  root; README covers the local setup.
- **`vk devices start|stop|restart <name>`**: boot, shut down or power-cycle an Android AVD or iOS
  simulator. `start` is idempotent and waits until the device is actually drivable.
- **`vk devices --all`**: also lists startable (not-yet-booted) AVDs and simulators.
- **`vk devices start|restart --wipe`**: erase the device's data first (`-wipe-data` / `simctl erase`).
- **`vk server --allow-device-control[=names]`**: let a client restart/stop the server's device;
  `=names` also permits starting those targets. The server may then listen with no device bound.
- **`--ensure-device[=name]`** on `ai`/`suite`/`install`: boot a device once before the first step.
- **`VERIKUN_EMULATOR`**: path to the SDK `emulator` binary when it is not on `PATH`.

### Changed
- **`vk devices`**: gains `KIND` and `NAME` columns, so an emulator shows the AVD name you pass to
  `stop`/`restart`.
- **`/v1/health`**: `serial` may now be `null`; adds `deviceControlEnabled`, `deviceNamingEnabled`
  and `deviceState` for feature detection.

### Fixed
- **`vk devices start --server`**: releases the device lock when it finishes, instead of `409`ing
  the run it just booted the device for.

### Changed
- **Docs site**: content column widened to 60rem, giving the reference tables more room on
  large screens.

## [0.22.2] - 2026-08-17

### Changed
- **`suggest-verikun-improvement`**: the draft is written to `.context/` for review; nothing is
  filed until you say so. ([#66])
- **Improvement reports**: `Shape of the fix` becomes a short `Proposed fix` — a few bullets,
  not a spec. ([#66])

[#66]: https://github.com/ddikman/verikun/issues/66

## [0.22.1] - 2026-08-15

### Added
- **The Flutter fixture raises a real system permission dialog** (`@vk_permission`, Android
  only), so [#79] reproduces on demand.

### Fixed
- **Hierarchy reads now see a window another app opens on top** — a runtime-permission dialog is
  no longer invisible to the companion. ([#79])

[#79]: https://github.com/ddikman/verikun/issues/79

## [0.22.0] - 2026-08-15

### Added
- **Device claims**: `vk` now picks a device no other job is driving; a busy one is refused
  with exit `2`. Writes `~/.verikun/devices/`; `VERIKUN_NO_CLAIM=1` opts out. ([#49])
- **`vk devices`**: a `USED BY` column names the job holding each device; `--json` gains
  `claim`. ([#49])
- **`vk device release [serial]`**: hands a device back without waiting for its claim to go
  stale. ([#49])

### Changed
- **Several attached devices no longer exits `2`** — a free one is auto-selected. Pass
  `--device` to pin it, as before. ([#49])
- **Changelog entries are now one line each**, per the new `changelog-entry` skill — root cause,
  benchmarks and rationale move to the PR body and `docs/`.

### Fixed
- **Failure evidence**: a step that could not resolve a device printed its error three times;
  capture is now skipped when there is no screen to photograph.

[#49]: https://github.com/ddikman/verikun/issues/49

## [0.21.1] - 2026-08-13

### Fixed
- **`npm link` produced a `vk` that died with "permission denied".** `tsc` writes
  `dist/bin/verikun.js` as 0644 and nothing set the executable bit, so the global symlink
  `npm link` creates pointed straight at a non-executable file. It never showed up for
  `npm install -g verikun`, because npm chmods `bin` targets itself while unpacking a
  tarball — only a source checkout was affected, which is to say only contributors, on a
  fresh clone, with an error that reads like a broken install rather than a missing mode bit.

  A `postbuild` step (`scripts/chmod-bin.mjs`) now chmods every path named in `package.json`'s
  `bin`, reading them from there so a renamed entry point cannot silently be left behind. It
  is silent on success on purpose: `npm pack --json` runs the `prepare` hook and then expects
  its own JSON on stdout, so a chatty build step is parsed as part of the pack result and
  takes the release gate down with it.

  `scripts/check-package-contents.mjs` now also asserts the packed tarball's `bin` is
  executable, not merely present — the mode is exactly the kind of thing that regresses
  without anyone noticing, since `npm install -g` keeps working either way.

  (Shipping in this release rather than one of its own — it landed on `main` unreleased.)

- **The companion no longer switches itself off for the rest of a long-lived process** — which
  is why `vk server` got no speedup from 0.21.0 at all ([#77]). It engages there exactly as it
  does locally; it just stopped at the first hiccup and never started again.

  Measured on a Pixel 3a, one `vk server` process, the same 12-command flow each time:

  | | assert avg | tap avg | flow total |
  |---|--:|--:|--:|
  | companion healthy | 0.33s | 0.89s | **7.7s** |
  | companion dead — **was** | 3.35s | 3.52s | 42.6s |
  | companion healthy again, same server — **was** | 3.33s | 3.49s | 42.5s |
  | either case — **now** | 0.33s | 0.89s | **7.9s** |

  The third row is the bug: a separate process had restarted the companion and `vk companion
  status` read `ready app held` throughout, while the server sat next to it on the 2.4s path.
  A stand-down was latched for the life of the process and `dims` was cached, so
  `ensureReady()` — the only path that restarts the companion from its device note — became
  unreachable after the first successful read. That is invisible when every command is its own
  process (a fresh one recovers: measured 3.03s then 0.28s) and permanent in a daemon.

  Three routine things reached it, all now retried after a minute rather than never:
  the companion's **own 15-minute idle shutdown**, which any idle CI server outlives; a
  **calibration mismatch**, which `calibrate()` already documents as usually just the screen
  moving between two dumps; and a **released connection**, which the stock fallback causes by
  design. Only facts that cannot change while the process runs — the device note saying
  `unsupported`, or no jar to push — still stand it down for good.

- **A stale `UiAutomation` connection no longer reports an empty screen forever.** After
  `vk launch` force-stops and restarts an app, the companion could return "null root" for a
  window that was plainly there — measured at 30s+ on a Pixel 3a while a stock `uiautomator
  dump` read the same screen fine. Since a null root is deliberately *not* a stand-down (it is
  normally the device mid-launch, and releasing the connection for it would drop every
  `launch --clear` onto the slow path), nothing recovered it: every selector command burned its
  full auto-wait and exited 1 on a readable screen. This one failed tests rather than slowing
  them.

  A run of null roots now escalates by duration — propagate, then recycle the connection once
  (release + re-acquire, ~1.05s, the thing measured to clear it), then fall back to the stock
  path if that did not help. Being slow always beats failing a selector on a screen that is
  there. The escalation is per-process, so it recovers inside any command that auto-waits
  (`tap`, `assert`, `text`, `find`, `wait`) and inside `vk server`; a bare single-shot `vk ui`
  has only one read and cannot, so it still reports no window until the next such command.

- **`vk server` hands the `UiAutomation` connection back on shutdown.** The companion outlives
  the process that started it, so Ctrl-C used to leave Appium, Layout Inspector and TalkBack
  locked out on that host for up to the full 15-minute idle window — with no obvious cause, and
  no way to stop it from a `--server` client (`vk companion` has no `--server` form).

### Added
- **`vk server` says which read path it is using**, on startup (`[server] reads: companion
  (ready app held)`) and as a `reads` field on `/v1/health`; a `--server` client echoes it once
  at run start. Reads execute server-side, so this was the one end of the connection that knew
  — and without it a companion that had silently stood down was indistinguishable from one that
  never engaged, for a whole suite. Requested in [#77]; the field is optional, so an older
  server simply omits it.
- **A `--server` suite index records the server's verikun version and read path** (`server: {
  url, verikun, reads }` in `index.json`). It previously recorded only the client's version, so
  a remote artifact could not say which verikun actually drove the device — the first thing you
  need to explain a suite that got slower after a server upgrade.

[#77]: https://github.com/ddikman/verikun/issues/77

## [0.21.0] - 2026-08-13

### Added
- **An on-device companion that makes an Android UI-hierarchy read ~12x faster** — `vk ui`
  goes from **2.44s to 0.18s** end to end on a physical SM-A415F, with **identical** output.
  Reading the hierarchy is the dominant cost of any suite, so this moves the whole runtime,
  not a rounding error. Every selector command benefits, not just `vk ui`: `find` 12.3x,
  `assert` 12.0x, `wait` 11.5x, `tap` 8.1x, `text` 3.6x (the remainder is `adb shell input`,
  which does not go through the companion yet).

  **On by default; `VERIKUN_COMPANION=0` opts out.** It shipped opt-in first and that was
  wrong — nobody discovers an environment variable they were never told about, and the
  people who most need the speedup are the least likely to go looking for it.

  It also makes auto-wait honour its window: a 5s wait for an element that never appears takes
  ~6.4s rather than ~10.8s, because the stock path's final 2.4s read starts just before the
  deadline and overshoots.

  The first read on a device costs ~6s to push, start and calibrate. The verdict is then
  remembered **on the device** (`/data/local/tmp/verikun-companion.note`, keyed by verikun
  version), so a restart after the 15-minute idle shutdown reuses it and costs ~2.1s. The
  same note records a device the companion could not start on at all, so that phone falls
  straight through to the stock read instead of paying a doomed startup on every command —
  which is what makes being on by default safe rather than merely fast.

  Profiling `adb shell uiautomator dump` showed only ~0.10s of its ~2.4s is work. The rest is
  paid fresh every call: ~1.22s starting ART and loading `uiautomator.jar`, and ~1.00s in
  `waitForIdle(1000, 10000)`. That second one is not a flat sleep — it waits for the
  accessibility event stream to have been *quiet* for a second, and a freshly connected
  bridge has no history of quiet, so it must observe one. A long-lived connection already
  does. The companion therefore keeps the full idle semantics and still returns in
  milliseconds; it is not trading safety for speed.

  It is Java compiled to dex (4KB), pushed to `/data/local/tmp` and run by the phone's own
  runtime via `app_process` — scrcpy's approach. **Nothing is installed**: no APK, no root,
  package list untouched. It shuts itself down after 15 minutes idle. It does **not** cache
  the hierarchy — every read walks the live tree; only the *connection* is kept, so the
  "re-capture fresh every command" rule is intact. It borrows the platform's own serialiser,
  so its XML is byte-identical to `uiautomator dump`'s.

  **A device has exactly one `UiAutomation` connection and the companion holds it** — while
  it runs, `uiautomator dump` is SIGKILLed, and Appium, Layout Inspector and TalkBack cannot
  attach. That is the one real cost, and the reason for the opt-out: `VERIKUN_COMPANION=0`,
  or `vk companion stop` to hand it back once. `vk companion status` reports it.

  It cannot fail a test. Every failure route releases the connection *before* falling back,
  because the stock path is not merely slower while the companion holds it — it is
  unavailable. A dead companion frees the connection by dying; one that cannot be asked
  nicely is killed. A fallback read costs ~3.4s against 2.4s if the companion had never
  existed.

  Before trusting it, verikun takes **one** real `uiautomator dump` and checks the companion
  reproduces it byte for byte, then remembers the answer on the device. The dumper clips node
  bounds to a display size, and **which size the platform uses changed between Android
  versions** — measured on three devices: a Samsung SM-A415F and a Google Pixel 3a, both on
  Android 12, clip to the app window; a Pixel 6 emulator on Android 14 clips to the physical
  display. The boundary is in AOSP itself — `DumpCommand` reads `getSize()` on the
  `android12-release` and `android13-release` branches and `getRealSize()` from
  `android14-release` onward — so it is the platform version, not the vendor, and a
  hard-coded choice is wrong on one side of it whichever side you pick. The gap (44–254px)
  would not fail loudly: it would shift every element near the bottom of the screen and land
  taps elsewhere while still reporting success. If neither candidate
  matches, the companion is declined and the stock path is used.

  New: `vk companion <status|stop>`, `VERIKUN_COMPANION`, `tools/` for on-device programs,
  and a [companion guide](https://ddikman.github.io/verikun/guides/companion/).
- **A `Self-healing in CI` docs page, and a plan-cache step in the reference workflow.** The
  question it answers came from a team running verikun in CI: *should it be allowed to heal a
  drifted step, or should that just fail the build?* The answer was spread across five pages,
  none of which framed it as a policy decision, and no page named the two fields you would
  gate on. It now states plainly that healing **cannot be turned off** (`maxRepairs` is a fixed
  3), and why that is safe: only a selector miss or an ambiguity is healable, an `assert`
  failure is structurally unhealable (it *returns* exit `1` rather than throwing, so the engine
  never sees a healable error), and `give_up` is terminal. Every repair leaves a `model-healed:`
  note in the report, a `modelRepairs` count in `index.json`, and a suggested prose fix — so the
  real choice is *heal and tell you* versus fail, not *heal silently* versus fail. For teams
  that want the strict gate anyway, it ships a `jq` step over the manifest rather than a new
  flag. It opens with a diagram of the split, because the common misreading is that the engine
  runs inside `vk server` — it does not; compile, cache, replay, repair and report assembly are
  all on the CI runner, and the device box holds no model key. The diagram's source prompt,
  model and required post-processing are kept beside the asset in
  `docs/src/assets/ci-architecture-overview.prompt.md`, since Starlight silently strips unknown
  frontmatter keys and would have discarded them.

  It also corrects a claim two pages made without qualification. **The plan cache is
  `./.verikun/plans/`, relative to the working directory, so a disposable CI runner starts cold
  and recompiles every test on every run** — the "a green suite costs roughly \$0" steady state
  was never reachable in CI as documented. `guides/natural-language-tests.md` and
  `internals/plan-ir-and-engine.md` now say so, `guides/troubleshooting.md` lists it as the
  first thing to check when a CI run costs more than expected, and
  `.github/workflows/suite.yml` — which `guides/remote-devices-and-ci.md` presents as a
  reference to copy — gained `actions/cache` restore/save steps so it stops teaching the
  mistake. The `restore`/`save` split is deliberate: the combined action does not save on a
  failed job, and a red run is precisely the one whose fresh compiles are worth keeping.

  Two facts documented for the first time: `reference/reports-and-test-runs.mdx` now names
  `tests[].modelRepairs` as its own manifest row (it was folded into a prose list, so the field
  a gate needs had no name in the docs), and the page records that a **100%-cached suite still
  needs a model key** — the provider is preflighted unconditionally because a repair must be
  possible at runtime, so a cache hit with no key still exits `3`.

  No version bump: no CLI behaviour changed.

### Changed
- **Android screenshots are about twice as fast**, and byte-for-byte identical. `screencap -p`
  makes the *phone* PNG-encode a full-resolution image, which we then immediately decode and
  shrink — so the encode was pure waste. Captures now come off the device as raw pixels
  (`screencap`, no `-p`) and are encoded here, at the size we actually keep. Measured on a
  physical SM-A415F: **`vk screenshot` 2.60s → 1.12s**, and `--full` 2.60s → 1.19s. The larger
  transfer is not the problem it looks like — 10MB of RGBA box-downscales in ~10ms and deflates
  in ~110ms on the host, against ~1.4s of on-device encoding avoided. Verified on-device: the
  PNG the old and new paths produce is identical byte-for-byte.

  This is a new **optional** `Driver.screenshotRaw()`, and `null` is a first-class answer: a
  backend without a raw path (iOS — `simctl` is already ~0.2s, so there is nothing to win) or a
  capture whose header we do not recognise falls back to `screenshot()`. Failure-evidence
  captures take the same route and stay full-resolution. An OEM laying the framebuffer out
  differently gets the old speed, never a wrong image.

### Fixed
- **Several `vk` processes starting on one device at once could fail outright.** Calibration
  works by *releasing* the device's single `UiAutomation` connection to take a real
  `uiautomator dump` — so two processes calibrating at once SIGKILL each other's dump.
  MEASURED: five concurrent first-ever reads on one device gave exit codes `[3,3,0,3,3]`,
  each reporting `Killed`.

  Calibration is now claimed, and the claim is granted by the **companion itself**, whose
  single-threaded accept loop makes it genuinely atomic. A process that does not get the
  claim waits for the verdict and never touches the connection meanwhile — waiting processes
  used to "helpfully" acquire it during the window the holder had deliberately released it,
  killing the very dump they were waiting for. A claim from a process that then dies goes
  stale after 45s, so nothing can wedge a device permanently.

  The obvious host-side lock does **not** work and is worth recording: Android's toybox
  `mkdir` **succeeds on an existing directory** (exit `0`, unlike POSIX), so a `mkdir` mutex
  silently grants itself to every caller. Five concurrent attempts all reported success.
  After the fix, five concurrent first-ever reads are `[0,0,0,0,0]`.

- **A transient or local problem could permanently mark a device as unable to run the
  companion.** That verdict is sticky — every later command on that phone would skip to the
  2.4s path — and two things could write it wrongly: a checkout that had not built the jar
  (a fault of *this* working copy, not of the device), and a startup collision (transient,
  and usually leaving a perfectly good companion running). It is now only recorded when the
  jar exists *and* a second look still finds nothing. `start()` also re-probes before
  stopping anything, so two racing processes can no longer kill each other's companion.

- **A command with a 120-second wait budget could abort after 20, because the app had not
  drawn yet.** `launch` force-stops the app before starting it (and `--clear` wipes its data
  too), leaving a gap of a second or two with no window at all. The platform correctly
  reports a null root for that gap, and the capture layer escalated it to a fatal environment
  error (exit `3`) after three attempts — throwing away a budget the caller had explicitly
  asked for. Measured before the fix: `wait --timeout 120000` aborted at ~20s on roughly half
  of the runs, with ~100 seconds unspent.

  A null root is now `NoWindowError`: an observation about the screen, not a broken machine.
  Every polling caller — `wait`, `find`, `assert`, `tap`, `text`, and the `vk ai` engine's
  guards — treats it as "nothing on screen yet" and keeps polling to its own deadline. Every
  *other* capture failure still surfaces immediately, because a missing adb or a wedged
  dumper is a machine to fix and polling it for two minutes helps nobody. A caller with no
  wait budget (a bare `vk ui`) still gets exit `3`, unchanged.

  The companion made this visible rather than causing it: with the stock dump's 2.4s latency
  the three attempts spanned 7-14s and usually outlasted the gap by accident, so the bug was
  being masked by being slow. It also no longer stands the companion *down* for a null root —
  that is the device's state, not a companion fault, and releasing the connection dropped the
  whole process onto the slow path for the rest of its life. After the fix: 0/5 aborts, and
  the companion stays connected across `launch --clear`.

- **A failed `uiautomator dump` could silently return the PREVIOUS screen.** `dumpXml` ran
  `uiautomator dump <path>` and then `cat <path>`, accepting anything containing
  `<hierarchy>` — but it never checked that *this* dump had written the file. The dump writes
  to a fixed path and leaves the last successful result there whenever it fails, and it fails
  without saying so in its exit code: AOSP's `DumpCommand` prints `ERROR: could not get idle
  state` and returns normally when `waitForIdle` times out on an animating screen. The stale
  XML is perfectly well-formed, so every check passed and the caller resolved selectors —
  and tapped coordinates — from a screen that could be minutes old. Measured: a dump killed
  at 18:46 happily served the 18:44 hierarchy.

  The file is now removed in the same device shell immediately before the dump, so `cat` can
  only succeed if this dump produced it; a genuinely failed capture now fails loudly (exit
  `3`) instead of quietly lying. Pre-existing — the companion below made it easy to hit, and
  is how it was found.
- **The release gate stopped understanding `npm pack --json`, which blocked the 0.20.0
  publish.** `scripts/check-package-contents.mjs` read the pack result as
  `JSON.parse(raw)[0]`, but **npm 12 returns an object keyed by package name** where npm ≤ 11
  returned an array — so the script died on `Cannot read properties of undefined (reading
  'files')` after every other release check had passed, with the tarball itself perfectly fine.
  It now accepts either shape.

  Nothing in CI could have caught it: `ci.yml` runs the check under the Node-bundled npm (10.x
  on Node 20, 11.x on Node 22), while `publish.yml` deliberately installs `npm@latest` because
  trusted publishing needs ≥ 11.5.1 — so the release job, and only the release job, gets
  whatever npm major shipped that morning. That is not a bug to pin away: the fix is for the
  script to survive an npm it has never seen, so an unrecognised shape now prints the npm
  version and the raw output and exits 1, instead of throwing a stack trace at whoever is
  mid-release.

  No version bump: no CLI behaviour changed.

## [0.20.0] - 2026-08-12

### Added
- **`vk doctor` now warns when your verikun is out of date**
  ([#59](https://github.com/ddikman/verikun/issues/59)). Two checks alongside the device probes: is
  this CLI behind npm's `latest`, and is the installed Claude Code plugin's skill documentation
  behind this CLI. `SKILL.md` asks the agent to run `vk doctor` once at the start of a session and
  to *tell you* rather than upgrade on your behalf.

  The skill is the agent-facing *contract*, so a stale copy is worse than no copy: an agent reads it
  and confidently uses a flag the installed CLI no longer has. The reporter's machine had a plugin 8
  minor versions behind its CLI, with nothing anywhere saying so — and that cannot be fixed from the
  plugin side, because marketplace auto-update is off by default for third-party marketplaces, the
  setting lives in the user's own config, and no plugin author can enable it.

  Both are **warnings**: printed on stderr with the command that fixes them, but they do not change
  doctor's exit code, because being out of date is not the same as a machine that cannot drive a
  device — and `3` is documented as "a machine to fix". (`ToolProbe` gained an `advisory` severity
  for this; a firewalled CI box must not go red either.) The whole check degrades to silence —
  offline, a captive portal's HTML body, an unreadable plugin registry — since an advisory must never
  fail a device run. Opt out with `VERIKUN_NO_UPDATE_CHECK`.

- **A `Platform support` page in the docs, and it is now the canonical platform matrix.** Every
  command, state modifier, `device set` key and reporting feature, split **Android** × **iOS**
  and each of those into **physical** and **emulator/simulator**. Previously "does this work on
  my setup?" had no single answer: the facts were spread across nine places in three different
  shapes, no column anywhere covered an Android emulator, and the selector-portability table
  existed verbatim in two files.

  Three things it states that nothing did before. **A physical iOS device supports none of the
  five device-setting keys** — `simctl` drives simulators only and `idb` covers interaction
  rather than preferences — while `vk device caps --ios` reports the *simulator* answer either
  way, because the capability table is static and only the driver knows what it resolved. So
  `caps` says `dark` is supported and `set` exits `3`. **`stay-awake` is a no-op on a simulator
  but a refusal on a device**, which the previous table flattened into one cell. And the
  **iOS-physical column is asserted from the source rather than measured** — the Flutter fixture
  cannot be installed on one without code signing, so no physical iPhone has been exercised end
  to end; the page says so rather than implying a measurement that never happened.

  The pages that carried a partial copy now link to it instead: `guides/ios-setup.md`'s
  seven-bullet limitations list and its duplicated selector table, and
  `reference/device-state.md`'s three-column key matrix. `guides/troubleshooting.md` keeps its
  symptom→meaning table, which answers a different question. Also corrects `ios-setup.md`'s
  advice to "prefer `text:`/`desc:`" on iOS, which contradicted the measured `@id`-first rule
  three lines below it in the same file.

  No version bump: no CLI behaviour changed.

- **Docs coverage is now enforced in CI.** `tests/docs-coverage.test.ts` reads `src/cli.ts` and
  `src/device/settings.ts` as text, extracts every dispatchable command (aliases included — they
  are fall-through `case` labels sharing a handler) and every `device set` key, and fails if any
  is missing from `reference/commands.md` or `guides/platform-support.md`.

  It closes a hole rather than adding ceremony: `pages.yml` is the only job that builds the docs
  site, and therefore the only thing that validates its links, and it is **path-filtered to
  `docs/**`**. A pull request that added a command to `src/cli.ts` and touched no docs file never
  triggered it, so nothing anywhere reported the omission. `ci.yml` runs the unit suite on every
  PR regardless of paths. The extraction asserts a floor on how many commands it found, so a
  regex that silently stops matching fails loudly instead of passing vacuously.

  `CLAUDE.md`'s versioning section is restated to match: one trigger, three inseparable
  consequences — version bump, changelog entry, **and** the docs page that owns the contract.
  Adding a command is now documented as five edits rather than two.

- **The docs home page shows the sidebar again.** It used Starlight's `template: splash`, a
  full-width landing layout that drops the sidebar *and* the table of contents — so the page most
  people land on was the one page with no navigation. Now `template: doc`; the hero is unchanged.

- **A documentation site at <https://ddikman.github.io/verikun/>.** An Astro Starlight site in
  `docs/`, deployed to GitHub Pages by the new `.github/workflows/pages.yml` (a pull request
  builds it as a check without deploying). 26 pages across four sections: Getting started
  (installation, a ten-minute first test, driving it from an AI agent), Guides (writing test
  cases, natural-language tests, suites, remote devices & CI, iOS setup, troubleshooting),
  Reference (commands, selectors, auto-wait, global flags, exit codes, environment variables,
  reports & test runs, device state, screenshots, AI plans & models), and Internals
  (architecture, core principles, the plan IR and replay engine, contracts, contributing).

  Two things existed nowhere before: a **single environment-variable reference** — all 18 were
  scattered across ten README locations — and a **troubleshooting guide** that says what a
  given failure actually means. The `vk server` + GitHub Actions setup is now explained step by
  step rather than linked as a file. On the contributor side, the load-bearing rules that only
  lived beside the code (heal-vs-terminal, run rollover, the plan-cache fingerprint, what is
  and is not recordable, the packaging allowlist) are written down in one place a change can be
  checked against.

  The site is a **separate npm project** — `docs/package.json` with its own lockfile, and the
  repo root has no `workspaces` key — so root `npm ci` never descends into it and the CLI
  package's zero-runtime-dependency rule is untouched. Nothing under `docs/` is in
  `package.json`'s `"files"`, so the npm tarball is byte-identical.
  `starlight-links-validator` fails the build on a dead internal link, which is what makes the
  README's 24 rewritten anchors safe to move.

- **The npm package now ships the agent skill and the `example/*.md` tests.** `npm install -g verikun`
  delivers the CLI *and* `SKILL.md` — the agent-facing contract — in one step, rather than needing a
  separate `npx skills add` / plugin install to obtain it. It lands at
  `.claude/skills/verikun/SKILL.md` inside the package, the same path it has in the repo (shipped,
  not duplicated), which also makes the relative `SKILL.md` links in the published README resolve
  rather than dangle.
- **Packaging is now verified against the built artifact, not just the config.** New
  `scripts/check-package-contents.mjs` packs the tarball and asserts its real contents — required
  docs present; environment/secret files (`.env*`, `*.pem`/`*.key`/`*.keystore`), the
  contributor-only `create-pr` skill, and `src/`/`tests/` absent. The secrets assertion is a third
  independent layer: the `files` allowlist and `.gitignore`'s `.env*` rules already exclude them, but
  npm's own always-excluded list does *not* cover `.env`, so removing both leaves no warning — and a
  leaked credential can't be unpublished out of mirrors. It runs in CI on
  every PR and as a release gate in `publish.yml` before `npm publish`, where a mistake would
  otherwise burn a version number npm will not let us reuse. This catches what an allowlist check
  structurally cannot: a stray `.npmignore`, a change in how npm treats the `.claude/`
  dot-directory, `.claude/skills` added alongside the exact skill path, or a subdirectory appearing
  under `example/`. That last one is not hypothetical — the allowlist entry is the glob
  `example/*.md` rather than a bare `example` precisely because the directory also holds the Flutter
  e2e fixture app, 74 files of Gradle/Xcode/PNG that no end user installing the CLI should download.
- `publish.yml` also verifies `package-lock.json` is in sync with `package.json`'s version. `npm ci`
  does not catch this — it errors only on dependency drift, never on the root `version` field.
## [0.19.0] - 2026-08-08

### Added
- **`vk device set` — change the device the app runs on, then put it back (#31).** Five settings
  to start: `airplane` (go offline, for retry/error handling), `dark`, `font-scale`, `rotation`
  and `stay-awake`, applied as `key=value` assignments so several land in one call —
  `vk device set dark=on font-scale=1.3 rotation=landscape`. Rounded out by `device get`,
  `device reset` and `device caps`. The design is snapshot → override → restore: `set` records
  what each setting held *before* it changed it, in the run file rather than in memory (every
  `vk` call is its own process, so an in-memory latch could not undo a flow that died), and
  `batch` / `ai` / `suite` restore from a `finally` — so a test that dies between `airplane=on`
  and its reset cannot leave the phone offline. A bare `vk device set` from a shell deliberately
  stays applied until you `vk device reset`.
- **A `@vk_device` screen on the Flutter fixture, so device settings are *assertable*.** Every
  line on it (`vk_dev_brightness`, `vk_dev_orientation`, `vk_dev_textscale`) is read from
  `MediaQuery` — from the platform, not from app state — so
  `assert @vk_dev_brightness --text dark` proves the app itself observed the change, rather
  than proving only that a value landed in a system database. The fixture also gains a
  `darkTheme`: with only a light theme, `ThemeMode.system` has nothing to switch to and a
  dark-mode check would pass vacuously. `example/example-test-devicestate.md` drives it on
  both platforms, and `tests/e2e/flutter-app.test.ts` covers the platform-divergent half
  (Android-only `rotation`; the iOS exit-3 refusal and its manual equivalent). Font scale is
  asserted as "grew, then was restored" rather than against a literal, because the effective
  ratio for `font-scale=1.3` differs per target — `1.30` on API 31, `1.26` on API 34 (Android
  14 scales large text non-linearly) and `1.35` on iOS (nearest Dynamic Type category). All
  three are captured in `example/flutter-app/README.md`'s measured facts.
- **A capability table (`src/device/settings.ts`) rather than five ad-hoc commands.** It declares
  each key's value domain and its per-platform support — `supported`, `unsupported`, or `noop` —
  and drives argument validation, the driver switch, `vk device caps` and the `vk ai` plan
  validator from one place. Android supports all five; on an iOS **simulator** `dark` and
  `font-scale` work via `simctl ui` (font scale maps to the nearest Dynamic Type category, and
  the applied category is echoed), `stay-awake` is an honest no-op, and `airplane`/`rotation`
  do not exist at all. Every `unsupported` entry names the manual equivalent and every `noop`
  says why it was unnecessary — both enforced by the unit suite, so a future setting cannot be
  added as a silent dead end.
- **`vk ai` can drive the device, and a bad setting fails at compile time.** `device` joins
  `KNOWN_COMMANDS` and the grammar, and `validateNode` checks a `device` leaf's keys and values
  during **plan validation** — unlike every other command, whose selector failures are runtime
  facts the engine can heal. A suite asking for `rotation` on iOS therefore fails before the
  first tap rather than twenty steps in, on a device it has already half-modified.

### Changed
- **A run rollover no longer strands the device snapshot.** `deviceOverrides` lives in the run,
  and `rolloverReason` *seals* runs on a device/session change or idle timeout — so the snapshot
  used to leave with the archive while `vk device reset`, which reads the active run, reported
  "nothing to restore" and left the device modified. Found the hard way: two workspaces driving
  different devices from one working directory ping-ponged the active run and left a phone dark
  and rotated. A same-device rollover now carries the overrides **forward**; a device-change
  rollover warns with the exact `vk device set … --device <serial>` needed to undo it, since a
  process pointed at the new device cannot drive the old one and restoring one device's values
  onto another would be worse than leaving it.
- `RunState` gained `deviceOverrides`, and `device` joined `RECORDABLE` — a report showing
  "checkout failed" without "we cut the network two steps earlier" points the reader at the
  wrong culprit. `stepName` renders the whole assignment list (`device set dark=on`).
- `exec.ts` gained `sleepSync`: the `Driver` interface is entirely synchronous, so a readback
  poll cannot await a timer. Built on `Atomics.wait`, keeping the zero-runtime-dependency rule.

### Fixed
- Nothing user-visible yet (this release adds a new capability), but two traps are handled
  rather than inherited: **`airplane=on` is verified by effect, not by its flag** — Android
  remembers a user who re-enabled wifi during a previous flight
  (`airplane_mode_toggleable_radios`), so `airplane-mode enable` can leave wifi *up*; verikun
  reads that list off the device, confirms each radio it names actually went down, and forces
  any survivor — because reporting "offline" while the app is still online would make an
  offline test pass for the wrong reason. And **`airplane=on` is refused over a wireless adb
  link** (exit 2, `--allow-wireless` overrides), since it would cut the very connection
  carrying the next command, with no way to turn it back on remotely.

## [0.18.1] - 2026-08-07

### Fixed
- **A `vk ai` run the engine failed is no longer archived as a GREEN report.** A test that
  failed because a **control node** failed — a `repeat` that exhausted without its target
  ever appearing, a `when` that matched no branch with no `else` — recorded no step, and
  both `report.xml` and `report.html` derived their verdict purely from the step tally. So
  the JUnit XML declared `failures="0"` for a failed test, in exactly the format CI trusts
  automatically, and the HTML showed all-PASS while the suite summary said FAIL. The same
  hole covered `read` failures, a repair give-up, and the budget/timeout aborts (which the
  engine reports as a bare flag with no reason attached at all).

  `Recorder.recordTerminalFailure` now records the engine's verdict before the archive: the
  run gains a top-level `failure` (`where` + reason, the same text the suite prints), and a
  synthetic failed step is appended — but **only when no step is already red**, so a leaf
  failure that already has its own testcase is not counted twice. `vk run archive`'s exit
  code and `vk suite`'s `failedSteps` follow from that with no further change.
- **Failure evidence for a failure no command produced.** `ExecBackend.captureFailure`
  grabs a screenshot + the UI hierarchy at the moment the engine gives up, attached to the
  recorded step exactly like a failing command's `step-N-fail.png`. Previously the archive
  of a control-node failure held no trace of the screen at all. Over `--server` this
  degrades honestly to the hierarchy only — the server has no screenshot route.
- **The report writer no longer infers pass/fail from the step tally alone.** `runFailure()`
  takes the run-level verdict (`failure`, falling back to `ai.ok`); if a failed run somehow
  still carries no red step, both renderers emit one synthetic failing testcase rather than
  reporting green. `report.html` also states the verdict in a banner at the top, since that
  page is where a human looks first.

## [0.18.0] - 2026-08-06

### Added
- **Archive-time device log capture by default** ([#56]) — `vk run archive` (and
  rollover / `vk ai` seals) now write a bounded, session-scoped logcat dump to
  `artifacts/logcat.txt` without requiring an explicit `vk log` step. Opt out on
  green runs with `--no-logs` or `VERIKUN_NO_LOGS`; failed runs still capture.
  Capture is best-effort and never blocks sealing the report. Full dump linked from
  `report.html` meta; when the run launched an app, an app-scoped dump is also written
  to `artifacts/logcat-app.txt` and embedded in a bottom accordion. Noted in `report.xml`.
- **`logStart` over `--server`** ([#56]) — `/v1/exec` returns the device-clock
  marker and `/v1/logs` serves archive-time dumps, so remote CI archives scope
  logs the same way a local run does.

## [0.17.0] - 2026-08-06

### Added
- **`vk suite --retries N`** ([#43]) — re-run a failed test up to N times so a
  transient flake can recover the suite instead of reding CI. A later pass exits
  `0` and surfaces a warning (`flaky` + prior `attempts` on the test row, suite
  `warnings` in the manifest/HTML); failed-attempt archives stay linked. Default
  `0` keeps today's gate.

  The bias is deliberately toward retrying: an attempt costs one test, while giving
  up costs the whole suite plus a human rerunning it. So an **environment break is
  retried too** — a `vk server` connection dropping or a device re-enumerating
  outlives the two-probe health window, and with attempts left the suite waits
  (short backoff, one `warnings` entry per blip) rather than aborting. Only two
  failures are never retried, because a rerun provably cannot change them: a **budget
  abort** (each attempt gets its own ceiling) and a **usage error** (exit `2` — an
  unreadable test file, a payload the server refuses). Once the attempts are gone, a
  still-broken environment aborts with exit `3` exactly as before.

[#43]: https://github.com/ddikman/verikun/issues/43
## [0.16.0] - 2026-08-05

### Added
- **`--selected`, `--checked`, `--focused` selector modifiers, each with a `--not-` form**
  ([#38]) — `--not-selected`, …, joining `--enabled`, which also gains `--not-enabled`. `selected`
  and `checked` were already parsed into `Element` and printed by `vk ui`; there was simply
  no way to match on them. Unset means *don't care*; the filter is applied to the candidate
  pool **before** the healing tiers, so a state-matching exact hit can never shadow a
  state-matching partial one. Combining `--x` with `--not-x` is a usage error (exit 2).

  The negative form is the load-bearing half. A segmented control whose options share one
  handler *flips* on any tap, and its default is content-driven — so "tap the option I
  want" lands on the other one whenever it was already chosen. Measured on the fixture:
  `vk tap @vk_mode_video` exits 0, prints `tapped … tap,selected`, and leaves the app in
  photo mode. The flow completes, nothing fails, and the run exercised the opposite mode —
  worse than a red test. `if-present "id:x --not-selected" { tap id:x }` makes the
  already-correct case a no-op instead.
- **A selector string may carry its own state modifiers** — `"id:mode_video --not-selected"`.
  Control nodes (`if-present`, `when`, `repeat`, `while-present`, `read`) hold a bare
  `selector: string` with nowhere to put a flag, and a guard is exactly where the toggle
  case needs one. Stripped only at the end of the string and only after whitespace, so
  `text:--selected` and `text:a --selected b` stay plain values; `Selector.raw` keeps the
  original so errors and reports echo what was written. `swipe --on` and every command
  inherit the same parser.
- **The `vk ai` grammar teaches all of it**, including the shared-handler toggle rule, so a
  compiled plan can express the guard. Verified end to end: the compiler emitted
  `{"type":"if-present","selector":"id:vk_mode_video --not-selected", …}` unprompted and
  the plan replayed model-free at `$0`.
- **A fourth fixture screen, `@vk_state`** (`example/flutter-app`) — a mode picker whose two
  options share one `_toggleMode()`, plus a field that takes real input focus. It is the
  instrument the facts below were measured with, and the device suite drives it.

### Fixed
- **`vk tap --enabled @submit` swallowed its selector.** `enabled` was missing from the
  argv parser's `BOOLEAN` set, and a non-boolean flag consumes the next token — so the
  selector became the flag's value and the command died with "Missing selector". Only the
  trailing form worked. All eight new modifier names are registered too.
- **`swipe --on <selector>` silently ignored `--index` and `--enabled`.** It built its
  selector directly instead of going through `buildSelector`; it now honours every
  modifier like the other selector commands.

### Platform notes
- **`--selected` / `--focused` are Android-only, and say so.** Measured against the fixture
  on an iPhone 17 Pro simulator: a selected and an unselected segment come back identical
  apart from label and frame. `idb ui describe-all --json` has no such key in its schema at
  all — no accessibility traits — so no app can supply it and there is nothing to derive.
  Using them with `--ios` therefore exits **3** with a named reason rather than matching
  nothing: a filter that can only ever match zero elements burns the full auto-wait window
  and then reports "No element matched selector", which is untrue about the screen and is
  precisely the false signal these modifiers were added to prevent. Same honest degrade as
  `clearApp` and `currentApp`. `--enabled` and `--checked` work on both platforms
  (`checked` is derived on iOS from the element type plus `AXValue`).

[#38]: https://github.com/ddikman/verikun/issues/38

## [0.15.0] - 2026-08-05

### Fixed
- **`tap`/`text` no longer press a point that does not reach their target** ([#42]).
  An element's centre is not always on the element: a row scrolled past the edge of its
  list arrives with bounds already clipped to the display, and a sticky bottom bar is
  drawn across the middle of whatever is under it. Pressing that point hit the *other*
  control — and the step reported success, so the run continued from the wrong place and
  failed several steps later on an unrelated symptom. Reproduced on a Pixel 3a: pressing
  a row's own centre recorded the sticky bar's button, not the row.

### Added
- **Auto scroll-into-view.** `tap` and `text` now bring their target into the clear
  before acting — into its scroll container, and out from under anything painted over
  it — then act, appending `(scrolled into view: N swipes)` to the confirmation. "Scroll
  down to X and tap it" is just `vk tap X`; the `repeat until X { swipe up }` idiom is no
  longer needed to reach something below the fold (the `vk ai` grammar now says so).
  Where the target cannot be reached at all, the action **fails with exit 1** instead of
  tapping blind coordinates. `--no-scroll` opts out.
- **`offscreen` marker** on elements with no pixel on screen, in `vk ui`'s output and
  `--json`. Nothing is hidden — inspection commands (`ui`/`find`/`assert`) neither scroll
  nor filter; only actions move the screen.
- **`Driver.viewport()`** — `screenSize()` corrected for the dump's rotation, memoized
  per driver instance. Every unknown degrades to "everything is visible", so a device
  whose screen size cannot be read behaves exactly as before.
- A **scroll screen** in the Flutter fixture (`example/flutter-app`) where every row
  records which control actually fired, plus e2e coverage that pins the wrong-tap
  reproduction, and two new measured facts in its README: Android's dumper hides
  off-screen nodes and clips the rest, and a fast swipe can take the app off the screen.

[#42]: https://github.com/ddikman/verikun/issues/42
## [0.14.0] - 2026-08-03

### Added
- **`suggest-verikun-improvement` skill.** When *verikun itself* is the friction — a model
  heal on a **cached** replay (the $0 replay that still woke the model), a repair give-up,
  or a recurring gotcha — the main `verikun` skill hands off to this new skill, which drafts
  a light, **TL;DR-first** improvement suggestion for `ddikman/verikun`. It is
  **draft-first** (the user reviews before anything is submitted) and **aggressively redacts**
  every app-under-test specific (package, on-screen text, selector values, test prose, logs,
  screenshots) so no client code or logic can leak. De-dup is by a generalised *category*
  fingerprint, so one issue tracks each verikun weakness class rather than one per app or
  control.
- **`cached` in `vk ai --json`.** The structured summary now reports whether the plan was a
  cached replay (`true`) or a fresh compile (`false`), so a heal on a cached replay — the
  signal the skill keys on — is detectable from the JSON instead of by parsing the
  `[ai] plan cache hit` stderr line.

## [0.13.0] - 2026-08-03

### Added
- **`vk ai --model gpt-4.1` — a cheaper alternative to the default `claude-sonnet-4-6`.** $2/$8 per
  1M against sonnet's $3/$15, priced in the bundled table like every other model. It reuses the
  existing `OpenAiProvider` (Chat Completions + strict `json_schema` Structured Outputs, which
  gpt-4.1 supports) and `OPENAI_API_KEY`, so it is a `MODELS` row rather than a new backend.
- `Price.cacheReadMult` — an optional per-model override for the cache-read multiplier. gpt-4.1
  bills cache reads at **0.25x** input ($0.50/1M), not the 0.1x every model in the table until now
  shared, and that table is what the `--max-cost-usd` gate meters. A `--cost-override` carries no
  multiplier and so still assumes 0.1x.

### Fixed
- `reasoning_effort` is now sent only to OpenAI models that accept it (a `REASONING_MODELS`
  allowlist, mirroring `claude.ts`'s `EFFORT_MODELS`). gpt-4.1 is the registry's first
  **non-reasoning** model and OpenAI rejects the parameter for it with a `400` — which the retry
  loop deliberately does not retry — so unguarded, `--model gpt-4.1 --effort high` would have died
  as a usage error (exit `2`) before reaching the device. An allowlist rather than a denylist: an
  unlisted model quietly forgoes effort instead of failing the run.

## [0.12.0] - 2026-08-03

### Added
- **Toolchain preflight** — device setup is now verified before tests run and will fail the suite instead of test-by-test.
  It will verify that idb and/or adb are available and that there are devices that can be used.
- **An aborted suite says which tests never ran** — `index.json` gains an `aborted` block
  and `index.html` a banner. Skipped tests are not counted as failures.

### Fixed
- **`vk ai` and `vk suite` exit `3` (was `1`) when the environment is what failed**, so a
  broken machine no longer looks like a failing app. Restores the documented exit-code contract.
- **A control-flow guard no longer reads an unreadable screen as "absent".** It used to skip
  its body, so a guard-heavy plan could pass having executed nothing.
- **No more duplicate `could not capture failure …` noise** when the toolchain is itself why
  the step failed. Evidence capture is still attempted, just not narrated twice.

### Known gap
- A failing `screenshot` step still stays green even when a missing tool caused it: a genuine
  screencap hiccup looks identical, so telling them apart needs a separate error type.

## [0.11.0] - 2026-07-31

### Added
- **`--enabled` selector modifier** — match only a control that is *actionable right now*
  (`enabled` plus, on Android, `clickable`/`longClickable`), and with auto-wait, block until it
  becomes so. A Submit/Check button that the app disables until a form validates is **present**
  long before it is **usable**, so a presence match taps a dead control, nothing happens, and the
  failure surfaces several steps later as a confusing timeout on whatever should have come next.
  Found by porting a real flow whose Maestro original needed the same guard (`enabled: true`).
  The filter is applied to the candidate pool *before* the healing tiers, so a disabled exact
  match cannot shadow an enabled partial one.
- **`vk ai` plans can branch, loop over an unknown-length list, and carry values — the fix for
  compile-from-one-playthrough (#33).** Four additions to the plan IR, all evaluated by the
  engine at replay, so a green run still costs **$0** and wakes no model:
  - **`when`** — ordered n-way dispatch: the first branch whose selector is on screen runs, and
    only it. For "this screen is one of N kinds, handle whichever it is". No match and no `else`
    is a **failure**, deliberately the opposite of `if-present` ("this may or may not be there").
    A silent skip inside a loop would spin to the cap doing nothing and report green.
  - **One level of control nesting**, so `repeat { when { … } }` — the loop-that-branches shape
    a dynamic flow needs — is finally expressible. `ir.ts` said *"a real flow that needs deeper
    nesting is the trigger to revisit"*; this was that flow.
  - **`while-present`** with an optional `bind` counter: repeats while a selector is present,
    exposing the index as `{{ctx.<name>}}`. Walks an index-addressed list whose length is not
    knowable at compile time ("tap each pair until they are all matched"). It may nest one level
    deeper than the branching nodes, since its own body is leaves.
  - **`read`** — capture `text`/`desc`/`id`/`idShort` off the live tree into `{{ctx.<name>}}`,
    for the case where a test must act on a value it cannot know in advance (an app that marks
    the correct answer in the semantic tree, and the test must then *type* it).
- **Placeholders** in any positional, flag value, or control-node selector: `{{ctx.NAME}}`,
  `{{env.NAME}}`, `{{uuid}}`, `{{timestamp}}`, `{{run_id}}`. `{{uuid}}`/`{{timestamp}}` are
  generated **once per run** and memoized, so a signup uses the same address in the email field,
  the confirm field and a later assert — and a different one next run, which is what stops a
  cached plan from colliding with the account its previous run created. The store is per
  `runPlan` call, not per process, so two tests in one `vk suite` do not share a value.
  An unset `{{ctx.*}}` or `{{env.*}}` **fails the step** rather than substituting an empty
  string. Placeholders live in the plan, never in the prose, so the cache key is unchanged.
  This is deliberately template substitution, not an expression language — there is no `eval`,
  no `vm`, and nothing to sandbox.

### Changed
- **A `repeat` that stops without ever seeing its selector now FAILS.** Both exits — cap
  exhausted and the structural no-progress bail — used to return success, so a loop whose body
  did nothing reported green. That is the reachable false green once bodies can branch (a `when`
  that matches nothing does nothing, the loop spins, the run passes). A post-loop confirmation
  check runs before failing, so a target that appears after the final iteration is not a false
  red. **This can turn a previously-green scroll-until red if it never actually found its row.**
- `validateNode` rejects an empty control body (`when`'s `else: []` is the one exception — the
  explicit "match nothing, do nothing" opt-in), and tolerates `null` for optional fields, which
  is how OpenAI/codex strict mode encodes an absent `else`/`bind`.

### Fixed
- **`vk ai`: the loop no-progress guard was blind to `content-desc`, so it aborted healthy loops
  on Flutter apps.** `structuralHash` (`src/agent/engine.ts`) fingerprinted the screen as
  `idShort|text|type`. Flutter maps `Semantics(label:)` to Android's `contentDescription` — i.e.
  to `desc`, never to `text` — so on a Flutter app every content-bearing node has an empty `text`
  and the fingerprint collapsed to `id||type` for the whole screen. Measured on a live screen: 14
  elements, **0** with `text`, 8 with `desc`. Two entirely different questions hashed
  byte-identically, and a loop answering a different one each iteration was declared stalled and
  failed. Now `id|text|desc|type` — and the full `id` rather than `idShort` (the suffix after the
  last `/`), so nodes from different namespaces cannot collide in what is meant to be a
  fingerprint. Presented as flakiness rather than a hard failure, since it only fired when the app
  happened to serve several same-shaped screens in a row.
- **`assert --text` now matches `content-desc` as well as `text`.** The same blindness in a second
  place: `evalAssert` compared `m.text` only, so on a Flutter app `assert @x --text "Welcome"`
  could never pass — while `text:Welcome` as a *selector* resolved fine, because the selector layer
  already falls back to `desc`. The two now agree. Strictly widening: it can only turn a false
  negative into a pass.
- **`vk ai`: an `if-present` guard now waits for its selector before deciding the optional UI is
  absent.** `present()` (`src/agent/engine.ts`) took a single `uiautomator` dump and trusted a
  successful-but-empty result — its retry loop only re-fired when the dump *threw*. Every
  selector-resolving leaf command auto-waits ~5s, so a guard was strictly **less patient than a
  bare `tap`**, and an interstitial that animated in a few hundred ms after a transition was
  missed by the very construct meant to catch it. This is the first of the fixes for the
  compile-from-one-playthrough problem (#33) — optional interstitials were one of its four
  variation classes.
- The window is **not** a pure wall-clock box. A UI dump measured ~2.4s on an emulator and can be
  ~10x faster on a physical device, so a time-only budget gives a fast phone a dozen looks at the
  screen and a slow emulator none — the first implementation of this fix was a silent no-op on
  exactly the devices that needed it. A non-zero window therefore guarantees **at least two
  looks**, and keeps polling while time remains. Cost of an absent guard is about one extra dump
  (~2-3.5s on the reference emulator, proportionally less on real hardware).
- A **loop's own exit check never pays the window** (`settleMs = 0`). That guard is absent on
  every iteration by construction — that is what makes it a loop — so inheriting the window would
  burn `cap ×` it (~37s at cap 25) to discover something already expected.
- The transient-dump retry is unchanged and **orthogonal** to the new window: a dump that throws
  is still retried once even with the window closed, so a flaky `uiautomator` call never reads as
  "absent" and skips a body that should have run.

### Added
- **`VERIKUN_GUARD_SETTLE_MS`** — tune the `vk ai` guard settle window without a rebuild (`0`
  restores the previous single-shot probe). The right value is device-dependent, so it is meant
  to be measured against a real app rather than guessed.


## [0.10.0] - 2026-07-26

### Added
- **`vk ai --model cursor-cli` — compile/repair off a logged-in `cursor-agent`, no API key.**
  The second CLI-agent backend, stacking on the same `CliProvider` class 0.9.0 introduced: it is
  a new `CliAgentSpec` (`CURSOR_SPEC`), not a new provider class. Anyone with a Cursor
  subscription and `cursor-agent login` can now run `vk ai` / `vk suite` without setting
  `ANTHROPIC_API_KEY` or `OPENAI_API_KEY`. Like `codex-cli` it is billed to the subscription, so
  its cost line reads `$0` and `--max-cost-usd` / `--cost-override` are inert.
- Unlike `codex`, `cursor-agent` has **no JSON-schema flag**, so the plan schema is injected into
  the prompt and `extractJson` peels the object back out of the `--output-format json` envelope;
  `parsePlan` / `validateNode` remains the execution trust boundary either way. The call runs
  `--mode ask` (read-only) with `--workspace` pointed at a scratch dir, so it never sees — let
  alone touches — your working tree, and is never given `--force` / `--yolo`. A `cursor-agent`
  run that reports `is_error` while still exiting `0` is surfaced as an environment error (exit
  `3`) rather than a confusing "did not return parseable JSON".

### Changed
- `providerAvailable` / `providerRequirement` / `makeProvider` (`cli.ts`) now look CLI backends up
  in one `CLI_SPECS` table instead of each carrying a per-CLI `switch` arm, and the "not found on
  PATH" error reuses the spec's own `loginHint` rather than restating it. Adding a third agent CLI
  is a spec plus a table entry.
- Corrected the `AgentProvider` docs in `CLAUDE.md` and `src/agent/provider.ts`, which still
  described a single v1 Claude implementation and never mentioned the OpenAI or CLI backends.

## [0.9.0] - 2026-07-21

### Added
- **`vk ai --model codex-cli` — drive the compiler/repair off a logged-in `codex` CLI, no
  API key.** A third provider backend (`CliProvider`, `src/agent/cli-provider.ts`) shells out
  to an already-authenticated coding-agent CLI instead of calling an HTTP API, so anyone with
  a ChatGPT subscription and `codex login` can run `vk ai` / `vk suite` without setting
  `ANTHROPIC_API_KEY` or `OPENAI_API_KEY`. It runs `codex exec` read-only in a neutral temp
  dir (never touching the working tree) and uses codex's native `--output-schema` to constrain
  the plan JSON; `parsePlan`/`validateNode` remains the trust boundary regardless of provider.
  The provider seam (`AgentProvider`) and the shared prompt/grammar are unchanged — it's one
  more class behind the same `providerFor(model)` routing. (The `cursor-cli` backend will stack
  on the same class next.)

### Changed
- Provider availability is now per-provider: HTTP providers still need their API key in the
  environment, while a CLI provider (`codex-cli`) is available when its binary is on PATH. The
  `vk ai`/`vk suite` preflight errors reflect this (e.g. "the `codex` CLI was not found on PATH
  — run `codex login`") instead of only naming an env var.
- For `codex-cli`, spend is billed to the user's subscription rather than per token, so cost is
  reported as `$0` and `--max-cost-usd` / `--cost-override` are inert no-ops; a run is bounded
  by `maxRepairs` and `--timeout` instead. Plans stay provider-agnostic in the cache, so a plan
  compiled by any model replays for free under `--model codex-cli` (use `--recompile` to force
  a fresh compile when comparing providers).

## [0.8.1] - 2026-07-21

### Changed
- `vk devices` now prints an aligned, headed table — a header row plus columns that
  line up across Android/iOS rows, with empty optional columns (MODEL/PRODUCT/NOTE)
  omitted. Previously rows were tab-joined and dropped empty cells, so a device
  missing a model/product slid its remaining cells out of alignment. `--json` output
  is unchanged.

## [0.8.0] - 2026-07-15

### Added
- **Automatic review screenshots in `vk ai` / `vk suite`.** The compiler now inserts
  `screenshot` steps around screen transitions and inside `if-present`/`repeat` bodies,
  so the archived HTML/JUnit report carries a before/after visual trail for post-run
  review. They are dumped for humans, never read back by the model (no token cost on
  replay), and are best-effort — a capture that fails is logged and skipped, never a
  test failure. Guidance for driving `vk` by hand is in SKILL.md / README (a screenshot
  taken as report evidence and never read back is free — only *reading* an image into an
  agent's context costs tokens).

### Changed
- `vk ai` / `vk suite` reports and JUnit now contain more `<testcase>` steps per run
  (the auto-inserted screenshots), so step/testcase counts are higher than in 0.7.0.
- The `vk ai` engine treats a `screenshot`/`shot` step that fails to capture as
  best-effort: it logs the failure and continues instead of failing the run.

## [0.7.0] - 2026-07-14

### Added
- **`vk suite <dir>`** — run a directory of natural-language tests (`*.md`,
  lexicographic order, `README.md` skipped) as one sequential suite: app data is
  reset between tests when `--app <id>` is given (iOS degrades to a force-stop),
  each test runs through the `vk ai` engine against one shared backend, and the
  suite writes an overview to `./.verikun/suites/<id>/` — `index.json` (a stable,
  `schemaVersion`ed manifest with per-test pass/fail, steps, repairs, cost, and
  duration) plus `index.html` linking every test's archived report. Exits 1 when
  any test failed, so the command doubles as the CI gate. Reporting providers
  compose over the manifest as CI steps (upload-artifact, rclone, `aws s3`) —
  no in-core upload plugins.
- **`vk server`** — expose the locally-connected device/simulator to remote
  verikun clients over HTTP+JSON (Node built-ins only). Only verikun's validated
  action grammar is executable (every `/v1/exec` request passes the same
  `validateNode` gate that guards `vk ai` model repairs — never `ui`/`log`, never
  a shell), the device/platform are fixed at startup (client flags can't repoint
  them), and auth is mandatory: a bearer key via `--auth-key` /
  `VERIKUN_SERVER_AUTH_KEY` (auto-generated and printed if omitted), compared with
  `crypto.timingSafeEqual`; `--allow-unsafe-anonymous` opts out loudly for
  networks that are themselves the boundary (e.g. Tailscale). Binds `127.0.0.1`
  by default (`--bind`/`--port` to expose); one run-token holds the device lock
  at a time (409 otherwise, idle locks are taken over); `--allow-install` enables
  the build-upload endpoint.
- **`--server <url>` remote mode for `vk ai` / `vk suite` / `vk install`** (or
  `VERIKUN_SERVER`, with `--auth-key` / `VERIKUN_SERVER_AUTH_KEY`): the whole
  engine — compile, plan cache, repair, run recording, reports, cost budget —
  runs on the caller (e.g. a disposable CI runner with the Anthropic key), while
  only validated leaf commands cross the network, one round-trip per command
  (auto-wait polling stays server-side). Each step's detail (selector, heal tier,
  resolved element, failure screenshot + hierarchy) is spliced back into the
  local run, so a remote run's report is identical to a local one's.
- **`vk install <app.apk|.ipa>`** — install a build on the device (`adb install
  -r` / `idb install`). With `--server`, the file is streamed to the server
  (which must run `--allow-install`) with sha256 integrity verification; the
  remote path accepts single-file `.apk`/`.ipa` only.
- **`.github/workflows/suite.yml`** — a reference GitHub Actions recipe: a
  throwaway `ubuntu-latest` runner builds verikun, installs the app build on the
  remote device via `vk install --server`, runs `vk suite --server` against it,
  uploads `.verikun/suites` + `.verikun/runs` as artifacts (with commented rclone
  / S3 provider examples over the manifest), and fails the job on any failed test.

## [0.6.0] - 2026-07-10

### Added
- **OpenAI models for `vk ai`.** `--model` now switches provider as well as model:
  alongside the Claude models it accepts `gpt-5.4-mini`, `gpt-5.4`, and `gpt-5.5`, served
  by a new `OpenAiProvider` (`src/agent/openai.ts`) that calls OpenAI's Chat Completions
  API over Node's built-in `fetch` — no SDK, so the zero-runtime-dependency rule still
  holds. OpenAI models read `OPENAI_API_KEY`; Claude models continue to read
  `ANTHROPIC_API_KEY`. The compile-once / replay-model-free engine, plan cache, and cost
  budget are unchanged — the provider is chosen behind the existing `AgentProvider` seam.
  Because the endpoint is the de-facto OpenAI-compatible shape, the same provider can
  later target Groq/xAI/Together/etc. by base URL.

## [0.5.0] - 2026-07-10

### Added
- **iOS simulator + device support at parity with Android**, via Facebook's
  [`idb`](https://github.com/facebook/idb). `vk --ios` now drives the full loop —
  `ui`/`find`, `tap`, `text`/`type`, `swipe`, `key`, `assert`, `wait`, plus the
  existing `screenshot`/`launch`/`stop`, and therefore `vk batch`, `vk ai`, and
  the JUnit/HTML test-run reports. The hierarchy comes from `idb ui describe-all`
  (parsed by the new `ui/ios-parse.ts` into the same `Element` model as Android);
  interaction, keys, and screen size use `idb ui …`; simulator
  screenshots/launch/stop/logs stay on `xcrun simctl` (no idb needed for those).
  Install idb with `brew install idb-companion` + `pip install fb-idb`;
  `vk doctor --ios` verifies it. The old `SimctlDriver` is replaced by `IdbDriver`.
  Documented caveats: `clear` is unsupported (iOS has no per-app data reset),
  `current` returns `(unknown)`, `swipe` duration is not honored, and `log`
  capture is simulator-only.
- **iOS `vk ai` example** (`example/example-test-ios.md`) — a plain-English Settings
  navigate-and-search smoke test, the iOS counterpart to the Android camera example.

## [0.4.1] - 2026-07-07

### Added
- **Published to npm** — install the CLI with `npm install -g verikun` (ships the
  compiled `dist/`, so no build-from-source needed). Added a root MIT `LICENSE`
  file and npm package metadata (`repository`, `homepage`, `bugs`, `keywords`,
  `author`, `publishConfig`).

### Changed
- **Build runs on the `prepare` lifecycle hook** (was `prepublishOnly`), so
  `npm publish`, `npm pack`, and install-from-git all compile `dist/` first —
  fixing an `npm pack` that previously produced a `dist`-less tarball.
- **`scripts/gen-version.mjs` now also stamps `.claude-plugin/plugin.json`'s
  `version`** from `package.json` (previously a manual sync), guarded by a new
  `tests/plugin-version.test.ts` drift check.

## [0.4.0] - 2026-07-06

### Added
- **`clear` command and `launch --clear`** to wipe an app's locally stored data —
  login/session, preferences, caches — resetting it to a just-installed state
  before a flow. Android via `pm clear` (which also force-stops the app);
  recorded as a test-run step like other lifecycle actions. iOS is not supported
  yet (`simctl` has no per-app data reset).
- **Unit test suite** (`npm test`) for the platform-agnostic core — selector
  matching/auto-healing, the `uiautomator` XML parser, element formatting, the
  PNG downscaler, JUnit/HTML report rendering, argument/duration parsing, and
  the device-shell escaper. It runs on Node's built-in test runner
  (`node:test`), so no test framework is added and the zero-runtime-dependency
  rule holds (dev deps remain `typescript` + `@types/node`). Tests live in
  `tests/*.test.ts`, compile via `tsconfig.test.json` into a gitignored
  `.test-build/`, and need no connected device.
- **`vk ai <file>`** — run a natural-language test: compiled once to a deterministic
  plan IR, replayed model-free, with the model woken only to repair a drifted selector
  (`src/agent/`). Every run is bounded by default — spend by `--max-cost-usd` (default
  $3) and wall-clock by `--timeout` (default 15m, e.g. `--timeout 5m`) — so a runaway
  compile/repair loop can't spend or hang without limit.
- **`launch`/`open` `--no-restart`** to bring an app forward without restarting it.
- **`example/`** — a natural-language `vk ai` example test and README.

### Changed
- `launch`/`open` **restarts by default** (force-stops the app first) so a rerun starts
  from a fresh state instead of a stale screen; `--no-restart` opts out.
- The `vk ai` plan cache is gated by a compiler fingerprint (verikun version + grammar)
  and written at compile time, so an unchanged test never recompiles and a verikun
  update never replays a plan an older build produced.

### Fixed
- `launch` resolves the launcher activity and uses `am start` instead of `monkey -c
  LAUNCHER` (which hangs on MIUI/HyperOS), and now detects a failed start (stderr + exit
  code), not just stdout.
- `vk ai` repair can **give up** (terminal failure) instead of substituting a wrong
  element onto a drifted screen and passing falsely.
- `vk log` hardened: `--since` is validated against the logcat timestamp charset (no
  device-shell injection) and `--out` is confined to the working directory.
- The `vk ai` trust boundary is tightened to every model-reachable sink, not just `vk
  log`: `screenshot --out` is confined to the working directory (was unguarded), and the
  `launch`/`stop`/`clear` package id is validated against a safe charset so model output
  can't inject into the device shell.
- `vk ai` rejects an empty compiled/cached plan instead of reporting a green pass for a
  test that ran no steps.
- `launch --no-restart` is parsed as a boolean, so it works before the package argument
  (`vk launch --no-restart <pkg>`) instead of swallowing it.
- A model-healed step no longer shows the failed attempt's screenshot/hierarchy in the
  report (it is a pass, not a failure).

## [0.3.0] - 2026-06-07

### Added
- **Screenshots are downscaled by default** to a 700px longest edge, so an agent
  reading one back spends far fewer tokens (image cost scales with pixel area)
  while UI text stays legible — a typical capture shrinks ~12× in area. New
  `vk screenshot` flags: `--more` (bump to a 1400px cap when 700 reads too
  coarse), `--max <px>` (an exact cap), and `--full` (write the original).
  `VERIKUN_SHOT_MAX_EDGE` changes the default globally.
- A dependency-free, pure-Node PNG resampler (`src/image.ts`, built on
  `node:zlib`). PNGs it can't safely resample (palette, 16-bit, interlaced) are
  written through untouched, so a capture is never corrupted — only left
  full-size. It never upscales.

### Fixed
- `vk --version` and `package-lock.json` now report the actual package version
  (both had drifted behind `package.json`).

## [0.2.0] - 2026-06-05

### Added
- **Test runs**: recordable actions form a run that archives to a JUnit
  `report.xml` plus a self-contained HTML report
  (`vk run start|status|archive|clear`), capturing timings, the resolved
  identifier per step, and — on failure — a screenshot and the page's UI
  hierarchy. `vk run archive` exits non-zero on failures, so it doubles as a CI
  gate. An implicit run auto-starts on the first action and rolls over (archiving
  the old one) on a device or session change, or after idle.
- **Selector auto-wait**: `tap`, `text`, `find`, `assert`, and `swipe --on` retry
  the lookup for up to 5s instead of failing on the first miss. `--wait <dur>`
  tunes the window (`8s`, `800ms`, bare ms), `--no-wait` / `--wait 0` fails fast,
  and `assert --gone` waits for disappearance. Ambiguous matches are never
  waited on.

## [0.1.0] - 2026-06-03

### Added
- Initial release. Drive a connected Android device (and partial iOS via
  `simctl`) Puppeteer-style: `tap`, `text`, `type`, `swipe`, `key`,
  `screenshot`, `launch`, `stop`, plus semantic hierarchy inspection (`ui`,
  `find`, `assert`, `wait`) with auto-healing selectors (`@id` / `text:` /
  `desc:` / `class:`), a machine-readable exit-code contract, and `--json`
  output everywhere.
