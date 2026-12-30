import java.util.Properties

plugins {
    id("com.android.application")
}

// Mizan for Android: the shared page in ../../web inside a WebView. No AI model, no network, no Google services.
// The release key lives in a local signing folder outside this repository (never in Git).
val sign = Properties().apply {
    val f = rootProject.file("../../../../signing/keystore.properties")
    if (f.exists()) f.inputStream().use { load(it) }
}

// versionCode grows by itself: the base below plus the number of commits, so new content always gets a new number.
// versionName is raised by hand when features or fixes change.
fun gitText(vararg args: String): String? = runCatching {
    providers.exec {
        workingDir(rootDir)
        commandLine("git", *args)
        isIgnoreExitValue = true
    }.standardOutput.asText.get().trim()
}.getOrNull()
val commitCount = gitText("rev-list", "--count", "HEAD")?.toIntOrNull() ?: 0

// A release APK is built from committed code only: uncommitted changes would share the last build's number.
if (gradle.startParameter.taskNames.any { it.contains("Release") }) {
    require(commitCount > 0) { "The Git history is needed to number a release build." }
    require(gitText("status", "--porcelain", "--untracked-files=no") == "") { "Commit the changes first, then build the release APK." }
}

android {
    namespace = "com.ibnkabed.mizan"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.ibnkabed.mizan"
        minSdk = 26
        targetSdk = 36
        versionCode = 2 + commitCount     // the base is never lowered
        versionName = "1.3.1"
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    signingConfigs {
        create("release") {
            if (sign.getProperty("storeFile") != null) {
                storeFile = rootProject.file("../../../../signing/ibnkabed-release.jks")
                storePassword = sign.getProperty("storePassword")
                keyAlias = sign.getProperty("keyAlias")
                keyPassword = sign.getProperty("keyPassword")
            }
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("release")
        }
    }

    buildFeatures {
        buildConfig = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

// The page is shared with the iPhone app: it is packed as the APK's assets straight from ../../web.
androidComponents {
    onVariants { variant -> variant.sources.assets?.addStaticSourceDirectory("../../web") }
}

dependencies {
    implementation("androidx.core:core-ktx:1.17.0")
    implementation("androidx.activity:activity-ktx:1.12.4")

    // UI tests in the emulator (.github/workflows/android.yml)
    androidTestImplementation("androidx.test.ext:junit:1.3.0")
    androidTestImplementation("androidx.test:runner:1.7.0")
    androidTestImplementation("androidx.test:rules:1.7.0")
}
