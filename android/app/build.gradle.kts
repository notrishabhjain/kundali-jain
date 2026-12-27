plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("com.google.devtools.ksp")
}

android {
    namespace = "com.jainkundali.app"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.jainkundali.app"
        minSdk = 26
        targetSdk = 34
        versionCode = 4
        versionName = "3.0.0"
    }

    // The release key comes from the environment (docs/android-release.md). Android only
    // installs an update signed with the same key as the app already on the phone.
    val keystore = System.getenv("ANDROID_KEYSTORE_FILE")
    signingConfigs {
        if (keystore != null) create("release") {
            storeFile = file(keystore)
            storePassword = System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias = System.getenv("ANDROID_KEY_ALIAS")
            keyPassword = System.getenv("ANDROID_KEY_PASSWORD")
        }
    }

    buildTypes {
        release {
            if (keystore != null) signingConfig = signingConfigs.getByName("release")
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
        freeCompilerArgs += listOf(
            "-opt-in=androidx.compose.material3.ExperimentalMaterial3Api"
        )
    }

    buildFeatures {
        compose = true
        buildConfig = true
    }

    composeOptions {
        kotlinCompilerExtensionVersion = "1.5.8"
    }
}

dependencies {
    // enforcedPlatform (not platform): FORCES every androidx.compose.* artifact — including the
    // transitive animation-core — to the BOM's mutually-tested versions. A plain platform() only
    // suggests versions and lost to a transitive bump, leaving material3 and animation-core skewed.
    // That skew made CircularProgressIndicator throw NoSuchMethodError (KeyframesSpec.at) on render.
    val composeBom = enforcedPlatform("androidx.compose:compose-bom:2024.01.00")
    implementation(composeBom)

    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.material:material-icons-core")
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-graphics")
    implementation("androidx.compose.ui:ui-tooling-preview")
    implementation("androidx.compose.foundation:foundation")
    // Explicit so the animation modules are first-class in the graph at the enforced version.
    implementation("androidx.compose.animation:animation")

    implementation("androidx.navigation:navigation-compose:2.7.6")

    implementation("androidx.room:room-runtime:2.6.1")
    implementation("androidx.room:room-ktx:2.6.1")
    ksp("androidx.room:room-compiler:2.6.1")

    implementation("androidx.datastore:datastore-preferences:1.0.0")

    implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.7.0")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.7.0")

    implementation("androidx.activity:activity-compose:1.8.2")
    implementation("androidx.core:core-ktx:1.12.0")

    // Serves the bundled kundali screens to the WebView.
    implementation("androidx.webkit:webkit:1.9.0")

    implementation("io.coil-kt:coil-compose:2.5.0")

    // Unit tests for the deterministic domain layer (REFERENCE.md §5 coverage strategy).
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.7.3")
}

// The kundali screens are the web build. Without it the app would open to a blank page.
val checkWebScreens by tasks.registering {
    val index = layout.projectDirectory.file("src/main/assets/www/index.html").asFile
    doLast {
        if (!index.exists()) throw GradleException("The kundali screens are missing. In the repository root run: npm ci && npm run build:android")
    }
}
tasks.named("preBuild") { dependsOn(checkWebScreens) }
