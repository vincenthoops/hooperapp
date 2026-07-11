import Foundation
import Observation
import PhotosUI

@Observable
final class FilmSubmissionViewModel {
    enum Stage: Equatable {
        case pickSource
        case uploading
        case analyzing
        case results
    }

    var stage: Stage = .pickSource
    var uploadProgress: Double = 0
    var selectedFocus: Workout.SkillFocus?
    var photoPickerItem: PhotosPickerItem?
    var selectedVideoURL: URL?
    var analysisResult: FilmAnalysis?
    var generatedWorkout: Workout?

    func selectSampleClip(using store: AppStore) {
        selectedVideoURL = nil
        Task { await runFlow(using: store) }
    }

    func handleRecordedVideo(url: URL?, using store: AppStore) {
        selectedVideoURL = url
        Task { await runFlow(using: store) }
    }

    func processPickerSelection(using store: AppStore) {
        guard let item = photoPickerItem else { return }
        Task {
            if let data = try? await item.loadTransferable(type: Data.self) {
                let tempURL = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString + ".mov")
                try? data.write(to: tempURL)
                await MainActor.run { self.selectedVideoURL = tempURL }
            }
            await runFlow(using: store)
        }
    }

    @MainActor
    private func runFlow(using store: AppStore) async {
        stage = .uploading
        uploadProgress = 0
        for step in 1...10 {
            try? await Task.sleep(nanoseconds: 120_000_000)
            uploadProgress = Double(step) / 10.0
        }

        stage = .analyzing
        let (analysis, workout) = await store.submitFilm(url: selectedVideoURL, focus: selectedFocus)
        analysisResult = analysis
        generatedWorkout = workout
        stage = .results
    }

    func reset() {
        stage = .pickSource
        uploadProgress = 0
        selectedVideoURL = nil
        photoPickerItem = nil
        analysisResult = nil
        generatedWorkout = nil
    }
}
