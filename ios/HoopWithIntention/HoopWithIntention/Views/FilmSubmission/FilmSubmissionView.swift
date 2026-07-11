import SwiftUI
import PhotosUI

struct FilmSubmissionView: View {
    @Environment(AppStore.self) private var store
    @Environment(\.dismiss) private var dismiss
    @State private var viewModel = FilmSubmissionViewModel()
    @State private var showCamera = false

    var body: some View {
        @Bindable var viewModel = viewModel

        NavigationStack {
            ZStack {
                Theme.background.ignoresSafeArea()
                switch viewModel.stage {
                case .pickSource:
                    pickSourceView
                case .uploading:
                    progressView(title: "Uploading Film...", progress: viewModel.uploadProgress)
                case .analyzing:
                    analyzingView
                case .results:
                    if let analysis = viewModel.analysisResult, let workout = viewModel.generatedWorkout {
                        AnalysisResultsView(analysis: analysis, workout: workout) {
                            dismiss()
                        }
                    }
                }
            }
            .navigationTitle(viewModel.stage == .pickSource ? "Submit Film" : "")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Cancel") { dismiss() }
                        .tint(Theme.purpleLight)
                }
            }
            .sheet(isPresented: $showCamera) {
                CameraPicker { url in
                    viewModel.handleRecordedVideo(url: url, using: store)
                }
            }
            .onChange(of: viewModel.photoPickerItem) { _, _ in
                viewModel.processPickerSelection(using: store)
            }
        }
    }

    private var pickSourceView: some View {
        ScrollView {
            VStack(spacing: 24) {
                CardView {
                    VStack(spacing: 10) {
                        Image(systemName: "waveform.path.ecg")
                            .font(.system(size: 32))
                            .foregroundStyle(Theme.purpleGradient)
                        Text("Submit your film")
                            .font(Theme.FontStyle.header(20))
                            .foregroundStyle(Theme.textPrimary)
                        Text("Record a new clip or upload film from your library. Our AI will break down your strengths, weaknesses, and prescribe drills.")
                            .font(Theme.FontStyle.caption(14))
                            .foregroundStyle(Theme.textSecondary)
                            .multilineTextAlignment(.center)
                    }
                }

                VStack(alignment: .leading, spacing: 10) {
                    Text("Focus Area (optional)")
                        .font(Theme.FontStyle.body(14))
                        .foregroundStyle(Theme.textSecondary)
                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 10) {
                            ForEach(Workout.SkillFocus.allCases) { focus in
                                Button {
                                    viewModel.selectedFocus = viewModel.selectedFocus == focus ? nil : focus
                                } label: {
                                    Text(focus.rawValue)
                                        .font(Theme.FontStyle.caption(13))
                                        .foregroundStyle(viewModel.selectedFocus == focus ? .white : Theme.textSecondary)
                                        .padding(.horizontal, 14)
                                        .padding(.vertical, 8)
                                        .background(viewModel.selectedFocus == focus ? AnyShapeStyle(Theme.purpleGradient) : AnyShapeStyle(Color.white.opacity(0.06)))
                                        .clipShape(Capsule())
                                }
                                .buttonStyle(.plain)
                            }
                        }
                    }
                }

                VStack(spacing: 14) {
                    Button {
                        showCamera = true
                    } label: {
                        optionRow(icon: "camera.fill", title: "Record Film", subtitle: "Use your camera to capture a new clip")
                    }
                    .buttonStyle(.plain)

                    PhotosPicker(selection: $viewModel.photoPickerItem, matching: .videos) {
                        optionRow(icon: "photo.on.rectangle", title: "Upload from Library", subtitle: "Choose an existing video")
                    }

                    Button {
                        viewModel.selectSampleClip(using: store)
                    } label: {
                        optionRow(icon: "sparkles", title: "Use Sample Clip", subtitle: "Try it instantly with demo film")
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(20)
        }
    }

    private func optionRow(icon: String, title: String, subtitle: String) -> some View {
        CardView(padding: 16) {
            HStack(spacing: 14) {
                ZStack {
                    Circle().fill(Theme.purpleGradient).frame(width: 44, height: 44)
                    Image(systemName: icon).foregroundStyle(.white)
                }
                VStack(alignment: .leading, spacing: 3) {
                    Text(title).font(Theme.FontStyle.body(15)).foregroundStyle(Theme.textPrimary)
                    Text(subtitle).font(Theme.FontStyle.caption(12)).foregroundStyle(Theme.textSecondary)
                }
                Spacer()
                Image(systemName: "chevron.right").foregroundStyle(Theme.textSecondary)
            }
        }
    }

    private func progressView(title: String, progress: Double) -> some View {
        VStack(spacing: 20) {
            Spacer()
            ProgressView(value: progress)
                .tint(Theme.purpleLight)
                .padding(.horizontal, 40)
            Text(title)
                .font(Theme.FontStyle.body(16))
                .foregroundStyle(Theme.textPrimary)
            Spacer()
        }
    }

    private var analyzingView: some View {
        VStack(spacing: 20) {
            Spacer()
            ProgressView()
                .tint(Theme.purpleLight)
                .scaleEffect(1.4)
            Text("Analyzing your film...")
                .font(Theme.FontStyle.body(16))
                .foregroundStyle(Theme.textPrimary)
            Text("Breaking down strengths, weaknesses, and skill gaps")
                .font(Theme.FontStyle.caption(13))
                .foregroundStyle(Theme.textSecondary)
            Spacer()
        }
    }
}
