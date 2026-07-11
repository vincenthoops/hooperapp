# Hoop With Intention (iOS)

_Train with Purpose, Hoop with Intention_

A native SwiftUI companion to the Hooper project: users submit game/practice
film, get an AI breakdown of strengths/weaknesses, receive a prescribed
workout of drills, earn coins for completing drills, and spend those coins
customizing a basketball-themed avatar.

## Opening the project

Open `HoopWithIntention.xcodeproj` in Xcode 16+ and run the `HoopWithIntention`
scheme on an iOS 17+ simulator (Xcode creates the default scheme
automatically the first time you open the project). No signing team is
required to run on the Simulator.

## Structure

```
HoopWithIntention/
  App/              App entry point (HoopWithIntentionApp)
  Theme/            Colors, gradients, fonts (dark/purple design system)
  Models/           Workout, Drill, FilmAnalysis, UserProfile, AvatarItem
  Services/         FilmAnalysisService protocol + MockFilmAnalysisService
  Store/            AppStore (@Observable), MockData/DrillBank, persistence
  Components/       CardView, StatusPill, PrimaryButton, WorkoutCard,
                     FloatingTabBar, CoinBadge, SkillRatingBar, HeaderBar
  Views/
    Root/           RootTabView (floating tab bar + navigation), Route
    Home/           Dashboard: greeting, "Continue Your Journey", activity
    Workouts/       Workouts list (filter/sort) + workout detail + timer
    FilmSubmission/ Record/upload flow, upload + analyzing states, camera
    AvatarShop/     Coin balance, categories, live avatar preview
    Profile/        Stats, streak, link to Avatar Shop
  Resources/
    Assets.xcassets AppIcon + AccentColor placeholders
```

## Notes on the AI analysis stub

`MockFilmAnalysisService` (Services/FilmAnalysisService.swift) simulates a
~2.5s network round trip and returns random-ish strengths/weaknesses/skill
ratings. It conforms to `FilmAnalysisService`, so swapping in a real
vision-LLM backend later just means writing a new type that implements
`analyzeFilm(at:focus:) async throws -> FilmAnalysis` and passing it into
`AppStore(analysisService:)` — no other code changes.

`DrillBank.generateWorkout(from:)` (Store/MockData.swift) turns the
weaknesses in a `FilmAnalysis` into a concrete, drill-by-drill `Workout` via
keyword matching. A real backend could return the workout directly instead.

## Persistence

Coins, owned/equipped avatar items, and workout/drill completion are
persisted locally via `UserDefaults` (`Store/Persistence.swift`), encoded as
JSON. Swap `PersistenceStore`'s load/save internals for SwiftData or a
backend sync call later — `AppStore`'s public API doesn't need to change.

## Camera / photo library

`Views/FilmSubmission/CameraPicker.swift` wraps `UIImagePickerController`'s
camera source for in-app recording, and `FilmSubmissionView` uses
`PhotosPicker` (PhotosUI) for library uploads. A "Use Sample Clip" button is
also available so the full flow is demoable in the Simulator, which has no
camera.
