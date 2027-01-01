// Mendengarkan rekaman dan menuliskan kata yang terdengar, dengan model dikte bahasa Indonesia dari Apple (macOS 26 ke atas, di komputer ini, tanpa internet).
// Dipakai bicara.py untuk menemukan salah ucap. Pakai: telinga A.wav B.wav ...  -> satu baris JSON per berkas
//        telinga --siap    -> "ya" bila modelnya terpasang;  telinga --unduh -> mengunduh modelnya dari Apple (sekitar 330 MB)
import AVFoundation
import Foundation
import Speech
setvbuf(stdout, nil, _IONBF, 0)
let bahasa = Locale(identifier: "id_ID"), arg = Array(CommandLine.arguments.dropFirst()), tunggu = DispatchSemaphore(value: 0)
func telinga() -> DictationTranscriber { DictationTranscriber(locale: bahasa, contentHints: [], transcriptionOptions: [], reportingOptions: [], attributeOptions: []) }
func dengar(_ berkas: String) async throws -> String {
  let t = telinga(), a = SpeechAnalyzer(modules: [t]), f = try AVAudioFile(forReading: URL(fileURLWithPath: berkas))
  let hasil = Task { var s = ""; for try await r in t.results where r.isFinal { s += String(r.text.characters) + " " }; return s }
  if let z = try await a.analyzeSequence(from: f) { try await a.finalizeAndFinish(through: z) } else { await a.cancelAndFinishNow() }
  return try await hasil.value.trimmingCharacters(in: .whitespacesAndNewlines)
}
Task {
  do {
    if arg.first == "--siap" { print(await DictationTranscriber.installedLocales.contains { $0.language.languageCode == bahasa.language.languageCode } ? "ya" : "belum") }
    else if arg.first == "--unduh" { if let r = try await AssetInventory.assetInstallationRequest(supporting: [telinga()]) { try await r.downloadAndInstall() }; print("✓ Pemeriksa ucapan siap") }
    else { for f in arg { let s = try await dengar(f), j = try JSONSerialization.data(withJSONObject: ["berkas": f, "teks": s], options: [.sortedKeys]); print(String(data: j, encoding: .utf8)!) } }
    exit(0)
  } catch { FileHandle.standardError.write("\(error)\n".data(using: .utf8)!); exit(1) }
}
tunggu.wait()
