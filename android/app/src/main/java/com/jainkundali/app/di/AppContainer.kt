package com.jainkundali.app.di

import android.content.Context
import com.jainkundali.app.data.AppDatabase
import com.jainkundali.app.data.preferences.AppPreferences
import com.jainkundali.app.data.repository.AnushthaanRepository
import com.jainkundali.app.data.repository.ProfileRepository
import com.jainkundali.app.data.repository.SadhanaRepository
import com.jainkundali.app.update.AppUpdater

class AppContainer(context: Context) {
    private val database = AppDatabase.getInstance(context)

    val profileRepository = ProfileRepository(database.profileDao())
    val sadhanaRepository = SadhanaRepository(database.jaapDao(), database.meditationDao())
    val anushthaanRepository = AnushthaanRepository(database.anushthaanDao())
    val appPreferences = AppPreferences(context)
    val updater = AppUpdater(context.applicationContext, appPreferences)
}
