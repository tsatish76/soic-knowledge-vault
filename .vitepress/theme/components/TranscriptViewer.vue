<template>
  <div class="transcript-container" :class="{ 'is-relaxed-font': relaxedFont, 'is-focus-mode': focusMode && (isPlaying || activeCueIndex > 0) }">
    <!-- Top Context Breadcrumb & Actions -->
    <nav class="tv-topbar" aria-label="Transcript breadcrumb">
      <div class="tv-breadcrumb">
        <a href="/transcripts/" class="tv-crumb-link">
          <svg class="crumb-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
          Transcripts
        </a>
        <span class="tv-crumb-sep">/</span>
        <a :href="`/transcripts/?course=${course}`" class="tv-crumb-course">
          {{ courseLabel }}
        </a>
        <span class="tv-crumb-sep">/</span>
        <span class="tv-crumb-current">{{ shortLectureLabel }}</span>
      </div>

      <div class="tv-topbar-actions">
        <div class="tv-stepper-mini">
          <a
            v-if="prevLecture"
            :href="prevLecture.pageUrl"
            class="stepper-pill"
            :title="`Previous: ${prevLecture.lectureTitle}`"
          >
            ← Prev
          </a>
          <a
            v-if="nextLecture"
            :href="nextLecture.pageUrl"
            class="stepper-pill"
            :title="`Next: ${nextLecture.lectureTitle}`"
          >
            Next →
          </a>
        </div>

        <a :href="activeStageReportUrl" class="tv-report-btn">
          <svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
            <path d="M10 9H8" />
            <path d="M16 13H8" />
            <path d="M16 17H8" />
          </svg>
          Read Report (D1)
        </a>
      </div>
    </nav>

    <!-- Lecture Title & Study Controls -->
    <header class="transcript-header">
      <div class="header-main">
        <div class="meta-badges">
          <span class="badge id-badge">{{ lectureId }}</span>
          <span class="badge duration-badge" v-if="displayDuration">
            <svg class="meta-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {{ displayDuration }}
          </span>
          <span class="badge cues-badge">{{ displayTotalCues }} Paragraphs</span>
          <span v-if="chapters.length" class="badge stages-badge">{{ chapters.length }} Stages</span>
          <span v-if="sessionDate" class="badge date-badge">{{ sessionDate }}</span>
        </div>

        <h1 class="transcript-title">{{ cleanDisplayTitle }}</h1>
      </div>

      <!-- Command Controls Row: Search + Match Stepper + Typography + Time Jump -->
      <div class="controls-bar">
        <div class="search-cluster">
          <div class="search-box">
            <svg class="search-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              ref="searchInputRef"
              type="text"
              v-model="searchQuery"
              @keydown.enter.prevent="onSearchEnter($event)"
              placeholder="Search keywords (press /)..."
              class="search-input"
              aria-label="Search keywords in transcript"
            />
            <button v-if="searchQuery" @click="clearSearch" class="clear-search" aria-label="Clear search">
              ✕
            </button>
          </div>

          <div v-if="searchQuery.trim()" class="match-controls">
            <span class="match-counter" :class="{ 'no-matches': matchingCueIds.length === 0 }">
              {{ matchingCueIds.length > 0 ? `${activeMatchCursor + 1} / ${matchingCueIds.length}` : '0 matches' }}
            </span>
            <button
              class="match-step-btn"
              :disabled="matchingCueIds.length === 0"
              @click="stepMatch(-1)"
              title="Previous match (Shift+Enter)"
              aria-label="Previous search match"
            >▲</button>
            <button
              class="match-step-btn"
              :disabled="matchingCueIds.length === 0"
              @click="stepMatch(1)"
              title="Next match (Enter)"
              aria-label="Next search match"
            >▼</button>
            <button
              class="filter-mode-btn"
              :class="{ 'is-active': filterMatchesOnly }"
              @click="filterMatchesOnly = !filterMatchesOnly"
              title="Toggle between highlighting matches in full context vs. showing only matching paragraphs"
            >
              {{ filterMatchesOnly ? 'Matches Only' : 'Highlight' }}
            </button>
          </div>
        </div>

        <div class="right-utility-controls">
          <button
            class="comfort-btn"
            :class="{ 'is-active': relaxedFont }"
            @click="toggleRelaxedFont"
            title="Toggle relaxed reading font size & line spacing"
            aria-label="Toggle reading font size"
          >
            Aa
          </button>

          <form class="time-jump-form" @submit.prevent="jumpToEnteredTime">
            <input
              v-model="timeJumpInput"
              type="text"
              class="time-jump-input"
              placeholder="Jump e.g. 1:18:30"
              aria-label="Jump to timestamp"
            />
            <button type="submit" class="time-jump-btn" title="Jump to timestamp">Go</button>
          </form>
        </div>
      </div>

      <!-- Chapters Strip & Active Stage Jump Bar (Powered by D1 LECTURE MAP) -->
      <div v-if="chapters.length > 0" class="chapters-strip-wrap" ref="chaptersStripRef">
        <div class="chapters-strip-bar">
          <div class="chapters-bar-left">
            <button
              class="chapters-toggle-btn"
              @click="topStripOpen = !topStripOpen"
              :aria-expanded="topStripOpen"
              title="Toggle always-visible stage strip"
            >
              <svg class="ch-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="8" x2="21" y1="6" y2="6" />
                <line x1="8" x2="21" y1="12" y2="12" />
                <line x1="8" x2="21" y1="18" y2="18" />
                <line x1="3" x2="3.01" y1="6" y2="6" />
                <line x1="3" x2="3.01" y1="12" y2="12" />
                <line x1="3" x2="3.01" y1="18" y2="18" />
              </svg>
              <span>Chapters ({{ chapters.length }})</span>
              <span class="ch-chevron">{{ topStripOpen ? '▲' : '▼' }}</span>
            </button>

            <button
              class="chapters-expand-grid-btn"
              :class="{ 'is-active': showChapters }"
              @click="showChapters = !showChapters"
              title="Expand all chapters in a full multi-column grid"
            >
              {{ showChapters ? 'Hide Grid' : 'View All' }}
            </button>
          </div>

          <a
            v-if="currentActiveChapter"
            :href="currentActiveChapter.reportAnchor"
            class="stage-report-quick"
            title="Open matching Stage section in Detailed Lecture Report (D1)"
          >
            Stage {{ currentActiveChapter.stage }} Notes →
          </a>
        </div>

        <!-- Option 3: Always-Visible Horizontal Top Chapter Strip (Full Wrapped Titles) -->
        <div v-if="topStripOpen && !showChapters" class="top-chapters-strip" ref="topStripTrackRef">
          <button
            v-for="ch in chapters"
            :key="`strip-${ch.stage}-${ch.startSeconds}`"
            class="top-chapter-card"
            :class="{ 'is-active': currentActiveChapter && currentActiveChapter.stage === ch.stage && currentActiveChapter.startSeconds === ch.startSeconds }"
            @click="jumpToChapter(ch)"
          >
            <div class="top-ch-meta">
              <span class="top-ch-stage">Stage {{ ch.stage }} · {{ getStartTimestamp(ch) }}</span>
              <span class="top-ch-num">{{ ch.stage }}</span>
            </div>
            <div class="top-ch-title">{{ ch.title }}</div>
          </button>
        </div>

        <!-- Optional Expanded Full Multi-Column Chapters Grid -->
        <div v-if="showChapters" class="chapters-grid">
          <div
            v-for="ch in chapters"
            :key="`${ch.stage}-${ch.startSeconds}`"
            class="chapter-card"
            :class="{ 'is-active': currentActiveChapter && currentActiveChapter.stage === ch.stage && currentActiveChapter.startSeconds === ch.startSeconds }"
            @click="jumpToChapter(ch)"
          >
            <div class="ch-card-top">
              <span class="ch-stage-pill">Stage {{ ch.stage }}</span>
              <span class="ch-time">{{ ch.timestampRange }}</span>
            </div>
            <div class="ch-card-title">{{ ch.title }}</div>
            <div class="ch-card-bottom">
              <div class="ch-tags">
                <span v-for="tag in ch.tags" :key="tag" class="ch-tag">{{ tag }}</span>
              </div>
              <a
                :href="ch.reportAnchor"
                @click.stop
                class="ch-notes-link"
                title="Jump to Stage in D1 Report"
              >
                📖 Notes
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Resume Listening Bookmark Banner -->
    <div v-if="savedResume && !resumeDismissed && !loading" class="resume-bookmark-banner">
      <div class="resume-left">
        <span class="resume-badge">Resume Bookmark</span>
        <span class="resume-detail">
          Saved at <strong>{{ savedResume.timestamp }}</strong>
          <template v-if="savedResume.stageTitle"> · {{ savedResume.stageTitle }}</template>
          ({{ savedResume.percent }}%)
        </span>
      </div>
      <div class="resume-actions">
        <button class="resume-action-btn primary" @click="applySavedResume(true)">
          <svg class="mini-play-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="6 4 20 12 6 20 6 4" />
          </svg>
          Resume Listening
        </button>
        <button class="resume-action-btn" @click="applySavedResume(false)">Scroll There</button>
        <button class="resume-close-btn" @click="resumeDismissed = true" aria-label="Dismiss bookmark">✕</button>
      </div>
    </div>

    <!-- Unsupported Browser Notice (e.g. restricted in-app WebViews) -->
    <div v-if="!speechSupported && !speechNoticeDismissed && !loading" class="speech-unsupported-banner">
      <span>Audio Read-Aloud isn't supported in this embedded browser. Open this link in Chrome or Safari to listen.</span>
      <button class="resume-close-btn" @click="speechNoticeDismissed = true" aria-label="Dismiss notice">✕</button>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading lecture transcript...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-state">
      <p>⚠️ {{ error }}</p>
    </div>

    <!-- Transcript Feed -->
    <div v-else class="transcript-feed" ref="feedRef">
      <div v-if="displayedCues.length === 0" class="empty-filter-state">
        <p>No paragraphs match “{{ searchQuery }}”.</p>
        <button class="empty-reset-btn" @click="clearSearch">Reset Search</button>
      </div>

      <template v-for="cue in displayedCues" :key="cue.id">
        <!-- Inline Stage Chapter Divider (Shown in full-context reading mode) -->
        <div
          v-if="!filterMatchesOnly && cueChapterBannerMap.has(cue.originalIndex)"
          class="inline-chapter-divider"
        >
          <div class="divider-badge-group">
            <span class="divider-stage-tag">STAGE {{ cueChapterBannerMap.get(cue.originalIndex).stage }}</span>
            <span class="divider-title">{{ cueChapterBannerMap.get(cue.originalIndex).title }}</span>
          </div>
          <div class="divider-meta-group">
            <span class="divider-range">{{ cueChapterBannerMap.get(cue.originalIndex).timestampRange }}</span>
            <a
              :href="cueChapterBannerMap.get(cue.originalIndex).reportAnchor"
              class="divider-notes-link"
              title="Open this stage in the Detailed Report (D1)"
            >
              📖 Notes →
            </a>
          </div>
        </div>

        <article
          :id="cue.id"
          class="cue-card"
          :class="{
            'cue-active': activeCueIndex === cue.originalIndex,
            'cue-target': targetCueId === cue.id,
            'cue-match-focus': isMatchFocused(cue.id)
          }"
          @click="handleCueClick(cue)"
        >
          <!-- Left Rail: Play Trigger + Timestamp -->
          <div class="cue-left">
            <button
              class="play-cue-btn"
              :class="{ 'is-speaking': activeCueIndex === cue.originalIndex && isPlaying }"
              :title="activeCueIndex === cue.originalIndex && isPlaying ? 'Pause' : 'Read aloud from here'"
              :aria-label="activeCueIndex === cue.originalIndex && isPlaying ? 'Pause speech' : 'Play from paragraph'"
            >
              <span v-if="activeCueIndex === cue.originalIndex && isPlaying" class="eq-bars" aria-hidden="true">
                <i></i><i></i><i></i>
              </span>
              <svg v-else class="play-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="7 4 20 12 7 20 7 4" />
              </svg>
            </button>
            <span class="cue-timestamp">{{ cue.timestamp }}</span>
          </div>

          <!-- Center Content with Sentence-Level Click & Highlight -->
          <div class="cue-body">
            <div class="cue-top-meta">
              <div class="cue-left-badges">
                <span class="cue-index">#{{ String(cue.originalIndex + 1).padStart(2, '0') }}</span>
                <a
                  v-if="cueVerifyMap.has(cue.originalIndex)"
                  :href="cueVerifyMap.get(cue.originalIndex)[0].anchor"
                  @click.stop
                  class="verify-cue-badge"
                  :title="cueVerifyMap.get(cue.originalIndex).map(m => m.note).join(' | ') + ' — Click to open section in Report'"
                >
                  ? Verify{{ cueVerifyMap.get(cue.originalIndex).length > 1 ? ` (${cueVerifyMap.get(cue.originalIndex).length})` : '' }}
                </a>
              </div>

              <div class="cue-actions" @click.stop>
                <button
                  @click="copyCitation(cue)"
                  class="action-btn"
                  :class="{ 'copied': copiedState === `cite-${cue.id}` }"
                  title="Copy quote with SOIC timestamp citation"
                >
                  {{ copiedState === `cite-${cue.id}` ? '✓ Cited' : 'Cite' }}
                </button>
                <button
                  @click="copyMarkdownLink(cue)"
                  class="action-btn"
                  :class="{ 'copied': copiedState === `md-${cue.id}` }"
                  title="Copy Markdown timestamp link for notes"
                >
                  {{ copiedState === `md-${cue.id}` ? '✓ MD' : 'MD Link' }}
                </button>
                <a
                  :href="getCueSharePath(cue)"
                  @click.prevent="copyShareUrl(cue)"
                  class="action-btn"
                  :class="{ 'copied': copiedState === `url-${cue.id}` }"
                  title="Jump and copy direct link to this timestamp"
                >
                  {{ copiedState === `url-${cue.id}` ? '✓ URL' : 'Link' }}
                </a>
              </div>
            </div>

            <p class="cue-text">
              <template v-for="(chunk, cIdx) in cue.chunks" :key="cIdx">
                <span
                  class="cue-sentence"
                  :class="{
                    'is-active-sentence': activeCueIndex === cue.originalIndex && activeChunkIndex === cIdx && (isPlaying || activeChunkIndex > 0)
                  }"
                  @click.stop="handleChunkClick(cue, cIdx)"
                  title="Click sentence to listen from here"
                  v-html="highlightChunkText(chunk, cue.id)"
                ></span>{{ cIdx < cue.chunks.length - 1 ? ' ' : '' }}
              </template>
            </p>
          </div>
        </article>
      </template>
    </div>

    <!-- Bottom Lecture Pager -->
    <footer v-if="!loading && !error && (prevLecture || nextLecture)" class="tv-bottom-pager">
      <a v-if="prevLecture" :href="prevLecture.pageUrl" class="pager-card prev">
        <span class="pager-dir">← Previous Transcript</span>
        <span class="pager-title">{{ prevLecture.lectureId }}: {{ cleanText(prevLecture.lectureTitle) }}</span>
      </a>
      <div v-else></div>

      <a v-if="nextLecture" :href="nextLecture.pageUrl" class="pager-card next">
        <span class="pager-dir">Next Transcript →</span>
        <span class="pager-title">{{ nextLecture.lectureId }}: {{ cleanText(nextLecture.lectureTitle) }}</span>
      </a>
    </footer>

    <!-- Floating Resume Auto-Scroll Pill -->
    <transition name="fade">
      <button
        v-if="isPlaying && userScrolledAway"
        @click="resumeAutoScroll"
        class="resume-scroll-pill"
      >
        <svg class="pill-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
        Resume Following Voice
      </button>
    </transition>

    <!-- Studio-Grade Single-Row Audio Player Dock -->
    <div v-if="!loading && cues.length > 0" class="player-toolbar">
      <!-- Option 2: YouTube-Style Segmented Scrub Bar -->
      <div class="scrub-shell">
        <div
          class="scrub-segments-track"
          ref="scrubTrackRef"
          @click="handleScrubClick"
          @mousemove="handleScrubHover"
          @mouseleave="scrubPreview = null"
          role="slider"
          :aria-valuemin="0"
          :aria-valuemax="totalLectureSeconds"
          :aria-valuenow="activeCueSeconds"
          aria-label="Lecture chapters timeline scrubber"
        >
          <div
            v-for="seg in scrubSegments"
            :key="seg.key"
            class="scrub-seg"
            :class="{ 'is-current': seg.isCurrent, 'is-hovered': scrubPreview && scrubPreview.stageKey === seg.key }"
            :style="{ flexGrow: seg.duration }"
          >
            <div class="scrub-seg-fill" :style="{ width: seg.fillPercent + '%' }">
              <span v-if="seg.isCurrent" class="scrub-thumb"></span>
            </div>
          </div>

          <div v-if="scrubPreview" class="scrub-tooltip" :style="{ left: scrubPreview.percent + '%' }">
            <span class="scrub-tip-time">{{ scrubPreview.timestamp }}</span>
            <span v-if="scrubPreview.stageTitle" class="scrub-tip-stage">· {{ scrubPreview.stageTitle }}</span>
          </div>
        </div>
      </div>

      <!-- Compact Single-Row Controls -->
      <div class="player-body">
        <div class="player-left">
          <button
            @click="togglePlay"
            class="main-play-btn"
            :class="{ 'is-playing': isPlaying }"
            :disabled="!speechSupported"
            :title="speechSupported ? 'Play / Pause (Space)' : 'Audio not supported in this browser'"
          >
            <svg v-if="isPlaying" class="player-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
            <svg v-else class="player-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
            <span>{{ isPlaying ? 'Pause' : 'Listen' }}</span>
          </button>

          <div class="step-cluster">
            <button @click="jumpPreviousCue" class="nav-btn" title="Previous Paragraph (←)" aria-label="Previous paragraph">
              <svg class="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="19 20 9 12 19 4 19 20" />
                <line x1="5" x2="5" y1="19" y2="5" />
              </svg>
            </button>
            <button @click="jumpPreviousChunk" class="nav-btn micro-step" title="Previous Sentence (Shift+←)" aria-label="Previous sentence">
              ↺
            </button>
            <button @click="jumpNextChunk" class="nav-btn micro-step" title="Next Sentence (Shift+→)" aria-label="Next sentence">
              ↻
            </button>
            <button @click="jumpNextCue" class="nav-btn" title="Next Paragraph (→)" aria-label="Next paragraph">
              <svg class="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="5 4 15 12 5 20 5 4" />
                <line x1="19" x2="19" y1="5" y2="19" />
              </svg>
            </button>
          </div>

          <div class="time-stage-readout">
            <span class="current-timestamp-badge">{{ currentTimestampDisplay }}</span>
            <button
              v-if="chapters.length > 0"
              class="dock-chapters-btn"
              :class="{ 'is-open': dockChaptersOpen }"
              @click="toggleDockChapters"
              :title="`Stage ${currentActiveChapter?.stage}: ${currentActiveChapter?.title} — Click to browse all ${chapters.length} chapters`"
              :aria-expanded="dockChaptersOpen"
            >
              <svg class="dock-ch-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="8" x2="21" y1="6" y2="6" />
                <line x1="8" x2="21" y1="12" y2="12" />
                <line x1="8" x2="21" y1="18" y2="18" />
                <line x1="3" x2="3.01" y1="6" y2="6" />
                <line x1="3" x2="3.01" y1="12" y2="12" />
                <line x1="3" x2="3.01" y1="18" y2="18" />
              </svg>
              <span>Stage {{ currentActiveChapter?.stage || '1' }}</span>
              <span class="dock-ch-arrow">{{ dockChaptersOpen ? '▲' : '▾' }}</span>
            </button>
          </div>
        </div>

        <div class="player-right-controls">
          <!-- Compact Voice Picker -->
          <div class="voice-picker-wrap" title="Select Read-Aloud voice">
            <svg class="mic-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            </svg>
            <select v-model="selectedVoiceName" class="voice-select" aria-label="Select text-to-speech voice">
              <option v-for="voice in availableVoices" :key="voice.name" :value="voice.name">
                {{ voice.label }}
              </option>
            </select>
          </div>

          <!-- Direct Playback Speed Dropdown (0.75x - 2x) -->
          <div class="speed-picker-wrap" title="Select playback speed">
            <select
              v-model.number="playbackRate"
              @change="onSpeedChange"
              class="speed-select"
              :class="{ 'is-boosted': playbackRate !== 1.0 }"
              aria-label="Select playback speed"
            >
              <option v-for="rate in SPEED_STEPS" :key="rate" :value="rate">
                {{ rate }}x
              </option>
            </select>
          </div>

          <!-- Auto-Scroll Lock Icon Toggle -->
          <button
            @click="toggleAutoScroll"
            class="dock-icon-btn"
            :class="{ 'is-active': autoScroll }"
            :title="`Auto-scroll following voice: ${autoScroll ? 'ON' : 'OFF'}`"
            aria-label="Toggle auto-scroll"
          >
            <svg class="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="8" />
              <circle cx="12" cy="12" r="2.5" />
            </svg>
          </button>

          <!-- Focus / Teleprompter Dim Mode Toggle -->
          <button
            @click="toggleFocusMode"
            class="dock-icon-btn"
            :class="{ 'is-active': focusMode }"
            :title="`Focus mode (dims inactive paragraphs): ${focusMode ? 'ON' : 'OFF'}`"
            aria-label="Toggle focus mode"
          >
            <svg class="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
    <!-- Option 1: Dock Chapters Popover (Desktop) / Bottom Sheet (Mobile) -->
    <Teleport to="body">
      <div
        v-if="dockChaptersOpen"
        class="chapters-popover-backdrop"
        @click="dockChaptersOpen = false"
      ></div>

      <Transition name="dock-sheet-anim">
        <div
          v-if="dockChaptersOpen && chapters.length > 0"
          class="chapters-dock-sheet"
          role="dialog"
          aria-label="All Lecture Chapters"
        >
          <div class="dock-sheet-header">
            <div class="dock-sheet-heading">
              <span class="dock-sheet-title">Lecture Chapters</span>
              <span class="dock-sheet-count">{{ chapters.length }} Stages</span>
            </div>
            <button
              class="dock-sheet-close"
              @click="dockChaptersOpen = false"
              aria-label="Close chapters menu"
            >
              ✕
            </button>
          </div>

          <div class="dock-sheet-list" ref="dockSheetListRef">
            <div
              v-for="ch in chapters"
              :key="`dock-${ch.stage}-${ch.startSeconds}`"
              class="dock-sheet-row"
              :class="{ 'is-active': currentActiveChapter && currentActiveChapter.stage === ch.stage && currentActiveChapter.startSeconds === ch.startSeconds }"
              @click="selectChapterFromDock(ch)"
            >
              <div class="dock-row-left">
                <span class="dock-row-stage">Stage {{ ch.stage }}</span>
                <span class="dock-row-time">{{ getStartTimestamp(ch) }}</span>
              </div>

              <div class="dock-row-body">
                <div class="dock-row-title">{{ ch.title }}</div>
                <div v-if="ch.tags && ch.tags.length" class="dock-row-tags">
                  <span v-for="t in ch.tags" :key="t" class="dock-row-tag">{{ t }}</span>
                </div>
              </div>

              <a
                :href="ch.reportAnchor"
                @click.stop="dockChaptersOpen = false"
                class="dock-row-notes"
                title="Open Stage Notes in D1 Report"
              >
                Notes →
              </a>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute, inBrowser } from 'vitepress'
import manifestData from '../../transcripts-manifest.json'

const props = defineProps({
  course: { type: String, required: true },
  lectureId: { type: String, required: true },
  title: { type: String, default: '' },
  duration: { type: String, default: '' },
  totalCues: { type: Number, default: 0 }
})

const COURSE_LABELS = {
  chk: 'CHK · TVGP Checklist',
  cc: 'CC · Crash Course',
  fa: 'FA · Fundamental Analysis',
  vp: 'V&P · Valuation & Strategy',
  bf: 'BF · Behavioural Finance',
  bs: 'BS · Buy Sell',
  fas: 'FAS · Filter A Stock',
  ai: 'AI · AI-Powered Investor'
}

const SPEED_STEPS = [0.75, 1.0, 1.25, 1.5, 1.75, 2.0]

const route = useRoute()

const metaTitle = ref('')
const metaDuration = ref('')
const metaTotalCues = ref(0)

const cues = ref([])
const loading = ref(true)
const error = ref(null)

// Search & Filter states
const searchQuery = ref('')
const filterMatchesOnly = ref(false)
const activeMatchCursor = ref(0)
const searchInputRef = ref(null)
const timeJumpInput = ref('')

// Chapters & Resume states
const topStripOpen = ref(true)
const showChapters = ref(false)
const dockChaptersOpen = ref(false)
const chaptersStripRef = ref(null)
const topStripTrackRef = ref(null)
const dockSheetListRef = ref(null)
const savedResume = ref(null)
const resumeDismissed = ref(false)

// Audio & Reading Preference states
const activeCueIndex = ref(0)
const activeChunkIndex = ref(0)
const isPlaying = ref(false)
const playbackRate = ref(1.25)
const selectedVoiceName = ref('')
const availableVoices = ref([])
const autoScroll = ref(true)
const focusMode = ref(false)
const relaxedFont = ref(false)
const userScrolledAway = ref(false)
const speechSupported = ref(true)
const speechNoticeDismissed = ref(false)
const targetCueId = ref(null)
const copiedState = ref(null)

// Scrub preview state
const scrubTrackRef = ref(null)
const scrubPreview = ref(null)

const feedRef = ref(null)
let utterance = null
let playbackSessionId = 0
let programmaticScrollTimer = null
let isProgrammaticScroll = false

function cleanText(raw) {
  return String(raw || '')
    .replace(/^\d{2}\.\d{2}\.\d{2}\s+/, '')
    .replace(/\s*\|\s*/g, ' — ')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

function parseTimeToSeconds(timeStr) {
  if (!timeStr) return null
  const clean = String(timeStr).trim().replace(/[\[\]]/g, '')
  if (/^\d+$/.test(clean)) return parseInt(clean, 10)
  const parts = clean.split(':').map(Number)
  if (parts.some(isNaN)) return null
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2]
  if (parts.length === 2) return parts[0] * 60 + parts[1]
  return null
}

// Deterministic sentence chunking (used for both UI highlighting and SpeechSynthesis)
function chunkCueText(text) {
  const clean = String(text || '').trim()
  if (clean.length <= 180) return [clean]

  const sentences = clean.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) || [clean]
  const chunks = []
  let buffer = ''

  sentences.forEach(s => {
    if ((buffer + ' ' + s).trim().length > 180 && buffer.length > 0) {
      chunks.push(buffer.trim())
      buffer = s
    } else {
      buffer = (buffer + ' ' + s).trim()
    }
  })

  if (buffer.trim()) chunks.push(buffer.trim())
  return chunks.length > 0 ? chunks : [clean]
}

const courseLabel = computed(() => COURSE_LABELS[props.course.toLowerCase()] || props.course.toUpperCase())
const shortLectureLabel = computed(() => {
  const m = props.lectureId.match(/lec(\d+)/i)
  return m ? `Lec ${m[1].padStart(2, '0')}` : props.lectureId
})

const rawDisplayTitle = computed(() => props.title || metaTitle.value || props.lectureId)
const sessionDate = computed(() => {
  const m = String(rawDisplayTitle.value).match(/^(\d{2}\.\d{2}\.\d{2})\s+/)
  return m ? m[1] : null
})
const cleanDisplayTitle = computed(() => cleanText(rawDisplayTitle.value))
const displayDuration = computed(() => props.duration || metaDuration.value || '')
const displayTotalCues = computed(() => props.totalCues || metaTotalCues.value || cues.value.length)

const backToReportUrl = computed(() => `/courses/${props.course}/${props.lectureId}_Report`)

// Sibling navigation & manifest metadata (chapters + verify markers)
const siblingList = computed(() => manifestData[props.course.toLowerCase()] || [])
const currentSiblingIdx = computed(() =>
  siblingList.value.findIndex(item => item.lectureId.toLowerCase() === props.lectureId.toLowerCase())
)
const manifestEntry = computed(() =>
  currentSiblingIdx.value >= 0 ? siblingList.value[currentSiblingIdx.value] : null
)
const prevLecture = computed(() =>
  currentSiblingIdx.value > 0 ? siblingList.value[currentSiblingIdx.value - 1] : null
)
const nextLecture = computed(() =>
  currentSiblingIdx.value >= 0 && currentSiblingIdx.value < siblingList.value.length - 1
    ? siblingList.value[currentSiblingIdx.value + 1]
    : null
)

const chapters = computed(() => manifestEntry.value?.chapters || [])
const verifyMarkers = computed(() => manifestEntry.value?.verifyMarkers || [])

// Cues indexed once with sentence chunks
const indexedCues = computed(() =>
  cues.value.map((c, idx) => ({
    ...c,
    originalIndex: idx,
    chunks: chunkCueText(c.text)
  }))
)

// Map each chapter to the first cue at or after its start timestamp
const cueChapterBannerMap = computed(() => {
  const map = new Map()
  if (!chapters.value.length || !indexedCues.value.length) return map

  let searchStartIdx = 0
  chapters.value.forEach((ch, idx) => {
    if (idx === 0) {
      map.set(0, ch)
      return
    }
    for (let i = searchStartIdx; i < indexedCues.value.length; i++) {
      if (indexedCues.value[i].seconds >= ch.startSeconds) {
        if (!map.has(i)) {
          map.set(i, ch)
          searchStartIdx = i + 1
        }
        break
      }
    }
  })
  return map
})

// Map QA [? verify] markers to nearest cue
const cueVerifyMap = computed(() => {
  const map = new Map()
  if (!verifyMarkers.value.length || !indexedCues.value.length) return map

  verifyMarkers.value.forEach(marker => {
    let bestIdx = 0
    for (let i = 0; i < indexedCues.value.length; i++) {
      if (indexedCues.value[i].seconds <= marker.seconds) bestIdx = i
      else break
    }
    if (!map.has(bestIdx)) map.set(bestIdx, [])
    map.get(bestIdx).push(marker)
  })
  return map
})

const currentActiveChapter = computed(() => {
  if (!chapters.value.length || !cues.value.length) return null
  const currentSec = cues.value[activeCueIndex.value]?.seconds ?? 0
  let active = chapters.value[0]
  for (const ch of chapters.value) {
    if (ch.startSeconds <= currentSec) active = ch
    else break
  }
  return active
})

const activeStageReportUrl = computed(() =>
  currentActiveChapter.value?.reportAnchor || backToReportUrl.value
)

const activeCueSeconds = computed(() => cues.value[activeCueIndex.value]?.seconds ?? 0)

const totalLectureSeconds = computed(() => {
  if (cues.value.length === 0) return 1
  return Math.max(1, cues.value[cues.value.length - 1].seconds || 1)
})

const scrubSegments = computed(() => {
  const total = totalLectureSeconds.value
  if (cues.value.length === 0) return []

  if (!chapters.value.length) {
    const fill = Math.min(100, Math.max(0, (activeCueSeconds.value / total) * 100))
    return [
      {
        key: 'all',
        stage: '1',
        title: cleanDisplayTitle.value,
        start: 0,
        end: total,
        duration: total,
        fillPercent: fill,
        isCurrent: true
      }
    ]
  }

  return chapters.value.map((ch, idx) => {
    const start = idx === 0 ? 0 : ch.startSeconds
    const nextStart = chapters.value[idx + 1]?.startSeconds
    const end = nextStart !== undefined ? Math.max(start + 1, nextStart) : Math.max(start + 1, total)
    const duration = Math.max(1, end - start)

    let fillPercent = 0
    if (activeCueIndex.value === cues.value.length - 1 || activeCueSeconds.value >= end) {
      fillPercent = 100
    } else if (activeCueSeconds.value > start) {
      fillPercent = Math.min(100, Math.max(0, ((activeCueSeconds.value - start) / duration) * 100))
    }

    const isCurrent = currentActiveChapter.value
      ? currentActiveChapter.value.stage === ch.stage && currentActiveChapter.value.startSeconds === ch.startSeconds
      : false

    return {
      key: `${ch.stage}-${ch.startSeconds}`,
      stage: ch.stage,
      title: ch.title,
      start,
      end,
      duration,
      fillPercent,
      isCurrent
    }
  })
})

const matchingCueIds = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()
  if (!q) return []
  return indexedCues.value
    .filter(c => c.text.toLowerCase().includes(q))
    .map(c => c.id)
})

const displayedCues = computed(() => {
  const q = searchQuery.value.trim()
  if (!q || !filterMatchesOnly.value) return indexedCues.value
  const matchSet = new Set(matchingCueIds.value)
  return indexedCues.value.filter(c => matchSet.has(c.id))
})

const currentTimestampDisplay = computed(() => {
  if (!cues.value.length || activeCueIndex.value < 0) return '0:00:00'
  const c = cues.value[activeCueIndex.value]
  return c ? `${c.timestamp} / ${displayDuration.value}` : '0:00:00'
})

const progressPercent = computed(() => {
  if (cues.value.length <= 1) return 0
  return Math.min(100, Math.max(0, (activeCueIndex.value / (cues.value.length - 1)) * 100))
})

function isMatchFocused(cueId) {
  if (!searchQuery.value.trim() || matchingCueIds.value.length === 0) return false
  return matchingCueIds.value[activeMatchCursor.value] === cueId
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function highlightChunkText(chunkText, cueId) {
  const safeText = escapeHtml(chunkText)
  const q = searchQuery.value.trim()
  if (!q) return safeText
  const escapedQuery = escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const regex = new RegExp(`(${escapedQuery})`, 'gi')
  const cls = isMatchFocused(cueId) ? 'search-highlight active-match' : 'search-highlight'
  return safeText.replace(regex, `<mark class="${cls}">$1</mark>`)
}

watch(searchQuery, (newVal) => {
  activeMatchCursor.value = 0
  if (newVal.trim() && matchingCueIds.value.length > 0) {
    nextTick(() => scrollToCueId(matchingCueIds.value[0]))
  }
})

function stepMatch(delta) {
  if (matchingCueIds.value.length === 0) return
  const len = matchingCueIds.value.length
  activeMatchCursor.value = (activeMatchCursor.value + delta + len) % len
  scrollToCueId(matchingCueIds.value[activeMatchCursor.value])
}

function onSearchEnter(e) {
  stepMatch(e.shiftKey ? -1 : 1)
}

function clearSearch() {
  searchQuery.value = ''
  filterMatchesOnly.value = false
  activeMatchCursor.value = 0
}

function saveAudioPrefs() {
  if (!inBrowser) return
  try {
    localStorage.setItem(
      'soic-audio-prefs',
      JSON.stringify({
        rate: playbackRate.value,
        voiceName: selectedVoiceName.value,
        autoScroll: autoScroll.value,
        focusMode: focusMode.value,
        relaxedFont: relaxedFont.value
      })
    )
  } catch (e) {
    // ignore storage errors
  }
}

function loadAudioPrefs() {
  if (!inBrowser) return
  try {
    const raw = localStorage.getItem('soic-audio-prefs')
    if (!raw) return
    const p = JSON.parse(raw)
    if (SPEED_STEPS.includes(p.rate)) playbackRate.value = p.rate
    if (typeof p.voiceName === 'string' && p.voiceName) selectedVoiceName.value = p.voiceName
    if (typeof p.autoScroll === 'boolean') autoScroll.value = p.autoScroll
    if (typeof p.focusMode === 'boolean') focusMode.value = p.focusMode
    if (typeof p.relaxedFont === 'boolean') relaxedFont.value = p.relaxedFont
  } catch (e) {
    // ignore storage errors
  }
}

function saveListeningProgress(idx) {
  if (!inBrowser || !cues.value.length) return
  const cue = cues.value[idx]
  if (!cue) return

  const percent = cues.value.length > 1
    ? Math.round((idx / (cues.value.length - 1)) * 100)
    : 100

  let stageTitle = ''
  for (const ch of chapters.value) {
    if (ch.startSeconds <= cue.seconds) stageTitle = `Stage ${ch.stage}: ${ch.title}`
    else break
  }

  const payload = {
    cueIndex: idx,
    seconds: cue.seconds,
    timestamp: cue.timestamp,
    percent,
    stageTitle,
    updatedAt: Date.now()
  }

  try {
    localStorage.setItem(`soic-transcript-progress:${props.lectureId}`, JSON.stringify(payload))
    localStorage.setItem(
      'soic-transcript-last',
      JSON.stringify({
        lectureId: props.lectureId,
        course: props.course,
        title: cleanDisplayTitle.value,
        pageUrl: `/transcripts/${props.course}/${props.lectureId}`,
        ...payload
      })
    )
  } catch (e) {
    // ignore storage errors
  }
}

function loadSavedResume() {
  if (!inBrowser) return
  savedResume.value = null
  resumeDismissed.value = false
  try {
    const raw = localStorage.getItem(`soic-transcript-progress:${props.lectureId}`)
    if (!raw) return
    const parsed = JSON.parse(raw)
    if (parsed && parsed.cueIndex >= 1 && parsed.seconds > 15 && parsed.percent < 98) {
      savedResume.value = parsed
    }
  } catch (e) {
    // ignore
  }
}

function applySavedResume(startPlaying) {
  if (!savedResume.value) return
  const idx = Math.min(cues.value.length - 1, Math.max(0, savedResume.value.cueIndex))
  resumeDismissed.value = true
  activeCueIndex.value = idx
  activeChunkIndex.value = 0
  userScrolledAway.value = false
  scrollToActiveCue()
  if (startPlaying) {
    isPlaying.value = true
    speakCue(idx, 0)
  }
}

function getStartTimestamp(ch) {
  if (!ch || !ch.timestampRange) return '0:00'
  return String(ch.timestampRange).split(/[–-]/)[0].trim()
}

function jumpToChapter(ch) {
  jumpToSeconds(ch.startSeconds)
  if (isPlaying.value) {
    speakCue(activeCueIndex.value, 0)
  }
}

function selectChapterFromDock(ch) {
  dockChaptersOpen.value = false
  jumpToChapter(ch)
}

function toggleDockChapters() {
  dockChaptersOpen.value = !dockChaptersOpen.value
  if (dockChaptersOpen.value) {
    nextTick(() => {
      const activeRow = dockSheetListRef.value?.querySelector('.dock-sheet-row.is-active')
      activeRow?.scrollIntoView({ block: 'nearest' })
    })
  }
}

// Keep horizontal top chapter strip scrolled cleanly to the active card WITHOUT scrolling the page vertically
watch(
  () => currentActiveChapter.value?.stage,
  () => {
    if (!inBrowser || !topStripTrackRef.value) return
    nextTick(() => {
      const container = topStripTrackRef.value
      const activeCard = container?.querySelector('.top-chapter-card.is-active')
      if (!container || !activeCard) return
      const targetLeft = activeCard.offsetLeft - container.clientWidth / 2 + activeCard.clientWidth / 2
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' })
    })
  }
)

// ==========================================
// Deep-Link & Timestamp Jumping
// ==========================================
function jumpToSeconds(targetSeconds) {
  if (targetSeconds === null || cues.value.length === 0) return
  let closestIdx = 0
  let minDiff = Infinity
  for (let i = 0; i < cues.value.length; i++) {
    const diff = Math.abs(cues.value[i].seconds - targetSeconds)
    if (cues.value[i].seconds <= targetSeconds && diff < minDiff) {
      minDiff = diff
      closestIdx = i
    }
  }
  activeCueIndex.value = closestIdx
  activeChunkIndex.value = 0
  resumeDismissed.value = true
  const cue = cues.value[closestIdx]
  if (cue) {
    targetCueId.value = cue.id
    scrollToCueId(cue.id)
    saveListeningProgress(closestIdx)
    setTimeout(() => {
      targetCueId.value = null
    }, 3200)
  }
}

function jumpToEnteredTime() {
  const secs = parseTimeToSeconds(timeJumpInput.value)
  if (secs === null) return
  jumpToSeconds(secs)
  if (isPlaying.value) {
    speakCue(activeCueIndex.value, 0)
  }
}

function checkUrlTimestamp() {
  if (!inBrowser) return false
  const params = new URLSearchParams(window.location.search)
  const t = params.get('t') || window.location.hash.replace('#t=', '')
  const targetSeconds = parseTimeToSeconds(t)
  if (targetSeconds !== null) {
    resumeDismissed.value = true
    setTimeout(() => jumpToSeconds(targetSeconds), 120)
    return true
  }
  return false
}

function smoothScrollElement(el) {
  if (!el || !inBrowser) return
  isProgrammaticScroll = true
  clearTimeout(programmaticScrollTimer)
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  programmaticScrollTimer = setTimeout(() => {
    isProgrammaticScroll = false
  }, 750)
}

function scrollToCueId(cueId) {
  if (!inBrowser) return
  const el = document.getElementById(cueId)
  if (el) smoothScrollElement(el)
}

// ==========================================
// Speech Synthesis (TTS) Engine with Chunking
// ==========================================
function formatVoiceLabel(v, normLang) {
  let cleanName = String(v.name || '')
    .replace(/\bOnline\s*\(Natural\)\s*-\s*/i, '')
    .replace(/\bNatural\s*-\s*/i, '')
    .replace(/^Microsoft\s+/i, '')
    .replace(/\s*-\s*English\s*\(([^)]+)\)/i, ' ($1)')
    .replace(/\s*-\s*Hindi\s*\(India\)/i, ' (Hindi)')
    .trim()

  if (!cleanName) cleanName = v.name
  if (normLang === 'en-in' && !/india|en-in/i.test(cleanName)) {
    return `${cleanName} (en-IN)`
  }
  if ((normLang === 'hi' || normLang.startsWith('hi-')) && !/hindi|hi-in/i.test(cleanName)) {
    return `${cleanName} (Hindi)`
  }
  if (normLang.startsWith('en-') && !/\([^)]+\)/.test(cleanName)) {
    const region = normLang.split('-')[1]?.toUpperCase()
    if (region) return `${cleanName} (en-${region})`
  }
  return cleanName
}

function loadVoices() {
  if (!inBrowser) return
  if (!('speechSynthesis' in window)) {
    speechSupported.value = false
    return
  }
  speechSupported.value = true

  const voices = window.speechSynthesis.getVoices() || []
  const list = []
  const seen = new Set()

  voices.forEach(v => {
    const normLang = String(v.lang || '').replace(/_/g, '-').toLowerCase().trim()
    const isEnglish = normLang === 'en' || normLang.startsWith('en-')
    const isHindi = normLang === 'hi' || normLang.startsWith('hi-')

    // Keep ONLY English and Hindi voices
    if (!isEnglish && !isHindi) return

    let priority = 3
    if (normLang === 'en-in') priority = 1
    else if (isHindi) priority = 2

    const dedupeKey = `${v.name}::${normLang}`
    if (seen.has(dedupeKey)) return
    seen.add(dedupeKey)

    list.push({
      voice: v,
      name: v.name,
      lang: normLang,
      label: formatVoiceLabel(v, normLang),
      priority
    })
  })

  list.sort((a, b) => a.priority - b.priority || a.label.localeCompare(b.label))

  // Fallback for mobile browsers/WebViews where getVoices() populates late or stays empty
  if (list.length === 0) {
    list.push({
      voice: null,
      name: '__default_en_in__',
      lang: 'en-in',
      label: 'Default (en-IN)',
      priority: 1
    })
  }

  availableVoices.value = list

  const savedValid = list.some(v => v.name === selectedVoiceName.value)
  if (!savedValid) {
    selectedVoiceName.value = list[0].name
  }
}

watch(selectedVoiceName, () => {
  saveAudioPrefs()
  if (isPlaying.value) {
    speakCue(activeCueIndex.value, activeChunkIndex.value)
  }
})

function speakCue(index, startChunkIdx = 0) {
  if (!inBrowser || !('speechSynthesis' in window)) {
    speechSupported.value = false
    return
  }
  if (!isPlaying.value) return
  if (index >= indexedCues.value.length) {
    isPlaying.value = false
    activeChunkIndex.value = 0
    return
  }

  // Mobile Safari often exposes voices lazily after first tap
  if (availableVoices.value.length <= 1 && availableVoices.value[0]?.name === '__default_en_in__') {
    loadVoices()
  }

  playbackSessionId++
  const currentSession = playbackSessionId

  activeCueIndex.value = index
  activeChunkIndex.value = startChunkIdx
  const cue = indexedCues.value[index]

  saveListeningProgress(index)

  if (autoScroll.value && !userScrolledAway.value) {
    scrollToCueId(cue.id)
  }

  window.speechSynthesis.cancel()

  const chunks = cue.chunks

  const speakChunk = (chunkIdx) => {
    if (!isPlaying.value || currentSession !== playbackSessionId) return
    if (chunkIdx >= chunks.length) {
      speakCue(index + 1, 0)
      return
    }

    activeChunkIndex.value = chunkIdx
    utterance = new SpeechSynthesisUtterance(chunks[chunkIdx])
    utterance.rate = playbackRate.value

    const matched = availableVoices.value.find(v => v.name === selectedVoiceName.value)
    if (matched && matched.voice) {
      utterance.voice = matched.voice
      utterance.lang = matched.voice.lang || 'en-IN'
    } else {
      utterance.lang = 'en-IN'
    }

    utterance.onend = () => {
      if (isPlaying.value && currentSession === playbackSessionId) {
        speakChunk(chunkIdx + 1)
      }
    }

    utterance.onerror = (e) => {
      if (e.error !== 'canceled' && e.error !== 'interrupted') {
        console.warn('SpeechSynthesis error:', e)
        isPlaying.value = false
      }
    }

    window.speechSynthesis.speak(utterance)
  }

  speakChunk(Math.max(0, Math.min(startChunkIdx, chunks.length - 1)))
}

function togglePlay() {
  if (isPlaying.value) {
    pauseSpeech()
  } else {
    isPlaying.value = true
    speakCue(activeCueIndex.value || 0, activeChunkIndex.value || 0)
  }
}

function pauseSpeech() {
  isPlaying.value = false
  playbackSessionId++
  if (inBrowser && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}

function handleCueClick(cue) {
  resumeDismissed.value = true
  activeCueIndex.value = cue.originalIndex
  activeChunkIndex.value = 0
  userScrolledAway.value = false
  isPlaying.value = true
  speakCue(cue.originalIndex, 0)
}

function handleChunkClick(cue, cIdx) {
  resumeDismissed.value = true
  activeCueIndex.value = cue.originalIndex
  activeChunkIndex.value = cIdx
  userScrolledAway.value = false
  isPlaying.value = true
  speakCue(cue.originalIndex, cIdx)
}

function onSpeedChange() {
  saveAudioPrefs()
  if (isPlaying.value) {
    speakCue(activeCueIndex.value, activeChunkIndex.value)
  }
}

function toggleAutoScroll() {
  autoScroll.value = !autoScroll.value
  saveAudioPrefs()
  if (autoScroll.value) userScrolledAway.value = false
}

function toggleFocusMode() {
  focusMode.value = !focusMode.value
  saveAudioPrefs()
}

function toggleRelaxedFont() {
  relaxedFont.value = !relaxedFont.value
  saveAudioPrefs()
}

function jumpNextCue() {
  if (activeCueIndex.value < indexedCues.value.length - 1) {
    activeCueIndex.value++
    activeChunkIndex.value = 0
    userScrolledAway.value = false
    saveListeningProgress(activeCueIndex.value)
    if (isPlaying.value) speakCue(activeCueIndex.value, 0)
    else scrollToActiveCue()
  }
}

function jumpPreviousCue() {
  if (activeCueIndex.value > 0) {
    activeCueIndex.value--
    activeChunkIndex.value = 0
    userScrolledAway.value = false
    saveListeningProgress(activeCueIndex.value)
    if (isPlaying.value) speakCue(activeCueIndex.value, 0)
    else scrollToActiveCue()
  }
}

function jumpNextChunk() {
  const cue = indexedCues.value[activeCueIndex.value]
  if (!cue) return
  if (activeChunkIndex.value < cue.chunks.length - 1) {
    activeChunkIndex.value++
    if (isPlaying.value) speakCue(activeCueIndex.value, activeChunkIndex.value)
  } else {
    jumpNextCue()
  }
}

function jumpPreviousChunk() {
  if (activeChunkIndex.value > 0) {
    activeChunkIndex.value--
    if (isPlaying.value) speakCue(activeCueIndex.value, activeChunkIndex.value)
  } else if (activeCueIndex.value > 0) {
    const prevIdx = activeCueIndex.value - 1
    const prevCue = indexedCues.value[prevIdx]
    const lastChunk = Math.max(0, (prevCue?.chunks.length || 1) - 1)
    activeCueIndex.value = prevIdx
    activeChunkIndex.value = lastChunk
    saveListeningProgress(prevIdx)
    if (isPlaying.value) speakCue(prevIdx, lastChunk)
    else scrollToActiveCue()
  }
}

function scrollToActiveCue() {
  const cue = cues.value[activeCueIndex.value]
  if (cue) scrollToCueId(cue.id)
}

function resumeAutoScroll() {
  userScrolledAway.value = false
  scrollToActiveCue()
}

// Scrubber bar interactions (synchronized with seconds-based segment widths)
function getScrubPosition(e) {
  if (!scrubTrackRef.value || cues.value.length === 0) {
    return { percent: 0, seconds: 0, cueIdx: 0 }
  }
  const rect = scrubTrackRef.value.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
  const seconds = Math.round(ratio * totalLectureSeconds.value)

  let closestIdx = 0
  let minDiff = Infinity
  for (let i = 0; i < cues.value.length; i++) {
    const diff = Math.abs(cues.value[i].seconds - seconds)
    if (cues.value[i].seconds <= seconds && diff < minDiff) {
      minDiff = diff
      closestIdx = i
    }
  }
  return { percent: ratio * 100, seconds, cueIdx: closestIdx }
}

function findChapterAtSeconds(sec) {
  if (!chapters.value.length) return null
  let found = chapters.value[0]
  for (const ch of chapters.value) {
    if (ch.startSeconds <= sec) found = ch
    else break
  }
  return found
}

function handleScrubHover(e) {
  if (cues.value.length === 0) return
  const { percent, seconds, cueIdx } = getScrubPosition(e)
  const cue = cues.value[cueIdx]
  const ch = findChapterAtSeconds(seconds)
  scrubPreview.value = {
    percent,
    timestamp: cue?.timestamp || '0:00',
    stageKey: ch ? `${ch.stage}-${ch.startSeconds}` : 'all',
    stageTitle: ch ? `Stage ${ch.stage}: ${ch.title}` : ''
  }
}

function handleScrubClick(e) {
  const { cueIdx } = getScrubPosition(e)
  resumeDismissed.value = true
  activeCueIndex.value = cueIdx
  activeChunkIndex.value = 0
  userScrolledAway.value = false
  saveListeningProgress(cueIdx)
  if (isPlaying.value) {
    speakCue(cueIdx, 0)
  } else {
    scrollToActiveCue()
  }
}

function handleManualIntentScroll() {
  if (!isPlaying.value || isProgrammaticScroll) return
  userScrolledAway.value = true
}

// Citation & Deep Links
function copyTextFeedback(text, key) {
  if (!inBrowser || !navigator.clipboard) return
  navigator.clipboard.writeText(text)
  copiedState.value = key
  setTimeout(() => {
    if (copiedState.value === key) copiedState.value = null
  }, 1800)
}

function copyCitation(cue) {
  const quote = `> "${cue.text}"\n— SOIC ${props.lectureId} [${cue.timestamp}]`
  copyTextFeedback(quote, `cite-${cue.id}`)
}

function copyMarkdownLink(cue) {
  const mdLink = `[[${cue.timestamp}](/transcripts/${props.course}/${props.lectureId}?t=${cue.seconds})]`
  copyTextFeedback(mdLink, `md-${cue.id}`)
}

function getCueSharePath(cue) {
  return `/transcripts/${props.course}/${props.lectureId}?t=${cue.seconds}`
}

function copyShareUrl(cue) {
  if (!inBrowser) return
  const url = `${window.location.origin}${getCueSharePath(cue)}`
  window.history.replaceState(null, '', getCueSharePath(cue))
  copyTextFeedback(url, `url-${cue.id}`)
}

// Keyboard shortcuts
function handleKeydown(e) {
  if (e.key === 'Escape' && dockChaptersOpen.value) {
    dockChaptersOpen.value = false
    return
  }

  const tag = e.target?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

  if (e.key === '/') {
    e.preventDefault()
    searchInputRef.value?.focus()
  } else if (e.code === 'Space') {
    e.preventDefault()
    togglePlay()
  } else if (e.code === 'ArrowRight') {
    e.preventDefault()
    if (e.shiftKey) jumpNextChunk()
    else jumpNextCue()
  } else if (e.code === 'ArrowLeft') {
    e.preventDefault()
    if (e.shiftKey) jumpPreviousChunk()
    else jumpPreviousCue()
  }
}

async function loadTranscriptData() {
  loading.value = true
  error.value = null
  pauseSpeech()
  clearSearch()
  activeCueIndex.value = 0
  activeChunkIndex.value = 0
  showChapters.value = false
  dockChaptersOpen.value = false
  loadSavedResume()

  try {
    const res = await fetch(`/data/transcripts/${props.course}/${props.lectureId}.json`)
    if (!res.ok) throw new Error(`Could not load transcript (${res.status})`)
    const data = await res.json()
    cues.value = data.cues || []
    metaTitle.value = data.lectureTitle || ''
    metaDuration.value = data.totalDurationFormatted || ''
    metaTotalCues.value = data.totalCues || cues.value.length
    loading.value = false
    checkUrlTimestamp()
  } catch (err) {
    error.value = err.message
    loading.value = false
  }
}

watch(
  () => `${props.course}:${props.lectureId}`,
  () => {
    if (inBrowser) loadTranscriptData()
  }
)

watch(
  () => route.fullPath,
  () => {
    if (inBrowser && !loading.value) checkUrlTimestamp()
  }
)

onMounted(() => {
  if (!inBrowser) return
  loadAudioPrefs()
  loadTranscriptData()
  loadVoices()

  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = loadVoices
  }

  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('wheel', handleManualIntentScroll, { passive: true })
  window.addEventListener('touchmove', handleManualIntentScroll, { passive: true })
})

onUnmounted(() => {
  pauseSpeech()
  clearTimeout(programmaticScrollTimer)
  if (inBrowser) {
    window.removeEventListener('keydown', handleKeydown)
    window.removeEventListener('wheel', handleManualIntentScroll)
    window.removeEventListener('touchmove', handleManualIntentScroll)
  }
})
</script>

<style scoped>
.transcript-container {
  max-width: 960px;
  margin: 0 auto;
  padding: 0.75rem 1rem 8.5rem 1rem;
  font-family: var(--vp-font-family-base);
}

/* Breadcrumb & Action Bar */
.tv-topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 1.25rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.tv-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
}

.tv-crumb-link,
.tv-crumb-course {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--vp-c-text-2);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.15s;
}

.tv-crumb-link:hover,
.tv-crumb-course:hover {
  color: var(--vp-c-brand-1);
}

.crumb-svg {
  width: 14px;
  height: 14px;
}

.tv-crumb-sep {
  color: var(--vp-c-text-3);
}

.tv-crumb-current {
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.tv-topbar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tv-stepper-mini {
  display: flex;
  align-items: center;
  gap: 4px;
}

.stepper-pill {
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.76rem;
  font-weight: 600;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  text-decoration: none !important;
  transition: all 0.15s;
}

.stepper-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.tv-report-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
  border: 1px solid rgba(16, 185, 129, 0.3);
  text-decoration: none !important;
  transition: all 0.15s;
}

.dark .tv-report-btn {
  color: #34d399;
}

.tv-report-btn:hover {
  background: #10b981;
  color: #ffffff;
  border-color: #10b981;
}

.dark .tv-report-btn:hover {
  color: #090d16;
}

.btn-svg {
  width: 14px;
  height: 14px;
}

/* Header & Title */
.transcript-header {
  margin-bottom: 1.5rem;
}

.meta-badges {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 0.65rem;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.meta-svg {
  width: 12px;
  height: 12px;
}

.id-badge {
  color: #059669;
  background: rgba(16, 185, 129, 0.12);
  border-color: rgba(16, 185, 129, 0.25);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.dark .id-badge {
  color: #34d399;
}

.stages-badge {
  color: #0891b2;
  background: rgba(6, 182, 212, 0.1);
  border-color: rgba(6, 182, 212, 0.24);
}

.dark .stages-badge {
  color: #22d3ee;
}

.date-badge {
  color: #b45309;
  background: rgba(245, 158, 11, 0.1);
  border-color: rgba(245, 158, 11, 0.22);
}

.dark .date-badge {
  color: #fbbf24;
}

.transcript-title {
  font-size: 1.65rem !important;
  font-weight: 800 !important;
  color: var(--vp-c-text-1);
  margin: 0 0 1.15rem 0 !important;
  padding: 0 !important;
  border: none !important;
  line-height: 1.28 !important;
}

/* Controls Row */
.controls-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
}

.dark .controls-bar {
  background: #0d1322;
  border-color: #1e293b;
}

.search-cluster {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1 1 220px;
  max-width: 320px;
}

.search-icon-svg {
  position: absolute;
  left: 10px;
  width: 15px;
  height: 15px;
  color: var(--vp-c-text-3);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 6px 28px 6px 32px;
  font-size: 0.84rem;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.dark .search-input {
  background: #090d16;
  border-color: #334155;
}

.search-input:focus {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.14);
}

.clear-search {
  position: absolute;
  right: 8px;
  background: transparent;
  border: none;
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
  cursor: pointer;
}

.match-controls {
  display: flex;
  align-items: center;
  gap: 5px;
}

.match-counter {
  font-size: 0.76rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: #d97706;
  padding: 2px 8px;
  border-radius: 6px;
  background: rgba(245, 158, 11, 0.12);
}

.dark .match-counter {
  color: #fbbf24;
}

.match-counter.no-matches {
  color: var(--vp-c-text-3);
  background: var(--vp-c-bg-mute);
}

.match-step-btn,
.filter-mode-btn {
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 0.74rem;
  font-weight: 600;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  cursor: pointer;
}

.match-step-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.filter-mode-btn.is-active {
  background: rgba(16, 185, 129, 0.14);
  border-color: #10b981;
  color: var(--vp-c-brand-1);
}

.right-utility-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.comfort-btn {
  padding: 6px 10px;
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 700;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: all 0.15s;
}

.comfort-btn.is-active {
  background: rgba(16, 185, 129, 0.14);
  border-color: #10b981;
  color: var(--vp-c-brand-1);
}

.time-jump-form {
  display: flex;
  align-items: center;
  gap: 4px;
}

.time-jump-input {
  width: 118px;
  padding: 6px 10px;
  font-size: 0.8rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  outline: none;
}

.dark .time-jump-input {
  background: #090d16;
  border-color: #334155;
}

.time-jump-input:focus {
  border-color: var(--vp-c-brand-1);
}

.time-jump-btn {
  padding: 6px 10px;
  border-radius: 8px;
  font-size: 0.76rem;
  font-weight: 700;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  cursor: pointer;
}

.time-jump-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

/* Chapters Strip (Powered by Lecture Map) */
.chapters-strip-wrap {
  margin-top: 10px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  overflow: hidden;
}

.dark .chapters-strip-wrap {
  background: #0d1322;
  border-color: #1e293b;
}

.chapters-strip-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 14px;
  flex-wrap: wrap;
}

.chapters-bar-left {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
  flex-wrap: wrap;
}

.chapters-toggle-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 4px 10px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition: border-color 0.15s, background-color 0.15s;
}

.chapters-toggle-btn:hover {
  border-color: var(--vp-c-brand-1);
}

.ch-svg {
  width: 14px;
  height: 14px;
  color: var(--vp-c-brand-1);
  flex-shrink: 0;
}

.ch-chevron {
  font-size: 0.65rem;
  color: var(--vp-c-text-3);
}

.chapters-expand-grid-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 4px 10px;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--vp-c-text-2);
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: border-color 0.15s, color 0.15s, background-color 0.15s;
}

.chapters-expand-grid-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.chapters-expand-grid-btn.is-active {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
}

.dark .chapters-expand-grid-btn.is-active {
  color: #34d399;
}

.chapters-current-label {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 180px;
}

.stage-num-badge {
  font-size: 0.68rem;
  font-weight: 800;
  text-transform: uppercase;
  padding: 2px 7px;
  border-radius: 5px;
  background: rgba(6, 182, 212, 0.12);
  color: #0891b2;
  white-space: nowrap;
}

.dark .stage-num-badge {
  color: #22d3ee;
}

.stage-current-title {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
  line-height: 1.35;
}

/* Always-visible Horizontal Chapter Strip (full wrapped multi-line titles) */
.top-chapters-strip {
  display: flex;
  align-items: stretch;
  gap: 10px;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 2px 14px 12px 14px;
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: rgba(148, 163, 184, 0.35) transparent;
}

.top-chapters-strip::-webkit-scrollbar {
  height: 6px;
}

.top-chapters-strip::-webkit-scrollbar-track {
  background: transparent;
}

.top-chapters-strip::-webkit-scrollbar-thumb {
  background: rgba(148, 163, 184, 0.32);
  border-radius: 9999px;
}

.top-chapters-strip::-webkit-scrollbar-thumb:hover {
  background: rgba(148, 163, 184, 0.52);
}

.top-chapter-card {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 6px;
  min-width: 245px;
  max-width: 300px;
  flex-shrink: 0;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.16s ease, background-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease;
}

.top-chapter-card:hover {
  border-color: rgba(16, 185, 129, 0.55);
  background: var(--vp-c-bg-soft);
  transform: translateY(-1px);
}

.top-chapter-card.is-active {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.1);
  box-shadow: 0 0 0 1px rgba(16, 185, 129, 0.25), 0 4px 12px rgba(16, 185, 129, 0.12);
}

.dark .top-chapter-card.is-active {
  background: rgba(16, 185, 129, 0.14);
}

.top-ch-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
}

.top-ch-stage {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  padding: 2px 7px;
  border-radius: 5px;
  background: rgba(6, 182, 212, 0.12);
  color: #0891b2;
  white-space: nowrap;
}

.dark .top-ch-stage {
  background: rgba(6, 182, 212, 0.16);
  color: #22d3ee;
}

.top-chapter-card.is-active .top-ch-stage {
  background: rgba(16, 185, 129, 0.18);
  color: #047857;
}

.dark .top-chapter-card.is-active .top-ch-stage {
  background: rgba(16, 185, 129, 0.22);
  color: #34d399;
}

.top-ch-num {
  font-size: 0.72rem;
  font-weight: 700;
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-text-3);
  white-space: nowrap;
}

.top-chapter-card.is-active .top-ch-num {
  color: #059669;
}

.dark .top-chapter-card.is-active .top-ch-num {
  color: #34d399;
}

.top-ch-title {
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.4;
  color: var(--vp-c-text-1);
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
}

.stage-report-quick {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  white-space: nowrap;
}

.stage-report-quick:hover {
  text-decoration: underline;
}

.chapters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 8px;
  padding: 10px 14px 14px 14px;
  border-top: 1px solid var(--vp-c-divider);
  max-height: 320px;
  overflow-y: auto;
}

.chapter-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  cursor: pointer;
  transition: all 0.15s ease;
}

.dark .chapter-card {
  background: #090d16;
  border-color: #1e293b;
}

.chapter-card:hover {
  border-color: var(--vp-c-brand-1);
}

.chapter-card.is-active {
  background: rgba(16, 185, 129, 0.09);
  border-color: #10b981;
}

.ch-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.ch-stage-pill {
  font-size: 0.68rem;
  font-weight: 800;
  color: var(--vp-c-brand-1);
  text-transform: uppercase;
}

.ch-time {
  font-size: 0.68rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: var(--vp-c-text-3);
}

.ch-card-title {
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--vp-c-text-1);
}

.ch-card-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-top: 2px;
}

.ch-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.ch-tag {
  font-size: 0.65rem;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(6, 182, 212, 0.1);
  color: #0891b2;
}

.dark .ch-tag {
  color: #22d3ee;
}

.ch-notes-link {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.ch-notes-link:hover {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}

/* Resume Bookmark Banner */
.resume-bookmark-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  margin-bottom: 1.25rem;
  border-radius: 11px;
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.resume-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
}

.resume-badge {
  font-size: 0.68rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 2px 7px;
  border-radius: 5px;
  background: rgba(16, 185, 129, 0.2);
  color: #059669;
}

.dark .resume-badge {
  color: #34d399;
}

.resume-detail {
  color: var(--vp-c-text-1);
}

.resume-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.resume-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: 7px;
  font-size: 0.76rem;
  font-weight: 600;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
}

.resume-action-btn.primary {
  background: #10b981;
  color: #052e16;
  border-color: #10b981;
  font-weight: 700;
}

.resume-action-btn.primary:hover {
  background: #34d399;
}

.mini-play-svg {
  width: 11px;
  height: 11px;
}

.resume-close-btn {
  background: transparent;
  border: none;
  color: var(--vp-c-text-3);
  cursor: pointer;
  padding: 2px 6px;
}

/* Loading & Empty */
.loading-state,
.error-state,
.empty-filter-state {
  text-align: center;
  padding: 3rem 1.5rem;
  color: var(--vp-c-text-2);
  border: 1px dashed var(--vp-c-divider);
  border-radius: 12px;
}

.empty-reset-btn {
  margin-top: 0.75rem;
  padding: 6px 14px;
  border-radius: 8px;
  background: var(--vp-c-brand-1);
  color: #ffffff;
  border: none;
  font-weight: 600;
  cursor: pointer;
}

/* Inline Chapter Dividers inside Feed */
.inline-chapter-divider {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 14px;
  margin-top: 0.65rem;
  border-radius: 10px;
  background: rgba(6, 182, 212, 0.06);
  border: 1px solid rgba(6, 182, 212, 0.22);
}

.divider-badge-group {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.divider-stage-tag {
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  padding: 2px 7px;
  border-radius: 5px;
  background: rgba(6, 182, 212, 0.16);
  color: #0891b2;
  white-space: nowrap;
}

.dark .divider-stage-tag {
  color: #22d3ee;
}

.divider-title {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.divider-meta-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.divider-range {
  font-size: 0.72rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: var(--vp-c-text-3);
}

.divider-notes-link {
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  white-space: nowrap;
}

.divider-notes-link:hover {
  text-decoration: underline;
}

/* Transcript Feed */
.transcript-feed {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.cue-card {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  transition: opacity 0.2s ease, border-color 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
  cursor: pointer;
}

.dark .cue-card {
  background: #0d1322;
  border-color: #1e293b;
}

/* Focus Mode dims surrounding inactive paragraphs */
.is-focus-mode .cue-card:not(.cue-active) {
  opacity: 0.42;
}

.is-focus-mode .cue-card:hover {
  opacity: 0.92;
}

.cue-card:hover {
  border-color: rgba(16, 185, 129, 0.45);
}

.cue-active {
  background: rgba(16, 185, 129, 0.07) !important;
  border-color: rgba(16, 185, 129, 0.45) !important;
  border-left: 4px solid #10b981 !important;
  box-shadow: 0 4px 14px rgba(16, 185, 129, 0.08);
  opacity: 1 !important;
}

.cue-match-focus {
  border-color: #f59e0b !important;
  box-shadow: 0 0 0 1px rgba(245, 158, 11, 0.35);
  opacity: 1 !important;
}

.cue-target {
  animation: targetPulse 1.1s ease-in-out 3;
  border-color: #06b6d4 !important;
  opacity: 1 !important;
}

@keyframes targetPulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(6, 182, 212, 0.45); }
  50% { box-shadow: 0 0 0 6px rgba(6, 182, 212, 0); }
}

.cue-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  min-width: 64px;
  padding-top: 2px;
}

.play-cue-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
}

.play-svg {
  width: 13px;
  height: 13px;
  margin-left: 1px;
}

.play-cue-btn:hover,
.play-cue-btn.is-speaking {
  background: #10b981;
  color: #ffffff;
  border-color: #10b981;
}

/* Equalizer Animation */
.eq-bars {
  display: inline-flex;
  align-items: flex-end;
  gap: 2px;
  height: 12px;
}
.eq-bars i {
  display: block;
  width: 2.5px;
  background: currentColor;
  border-radius: 2px;
  animation: eqBounce 0.7s ease-in-out infinite;
}
.eq-bars i:nth-child(2) {
  animation-delay: 0.15s;
}
.eq-bars i:nth-child(3) {
  animation-delay: 0.3s;
}
@keyframes eqBounce {
  0%, 100% { height: 4px; }
  50% { height: 12px; }
}

.cue-timestamp {
  font-size: 0.72rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: var(--vp-c-text-3);
  font-weight: 600;
}

.cue-body {
  flex: 1;
  min-width: 0;
}

.cue-top-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 5px;
}

.cue-left-badges {
  display: flex;
  align-items: center;
  gap: 8px;
}

.cue-index {
  font-size: 0.68rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 600;
  color: var(--vp-c-text-3);
}

.verify-cue-badge {
  font-size: 0.68rem;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 5px;
  background: rgba(245, 158, 11, 0.14);
  color: #b45309;
  border: 1px solid rgba(245, 158, 11, 0.32);
  text-decoration: none !important;
}

.dark .verify-cue-badge {
  color: #fbbf24;
}

.verify-cue-badge:hover {
  background: rgba(245, 158, 11, 0.25);
}

.cue-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: 0.55;
  transition: opacity 0.15s ease;
}

.cue-card:hover .cue-actions,
.cue-card:focus-within .cue-actions {
  opacity: 1;
}

.action-btn {
  font-size: 0.68rem;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 5px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  text-decoration: none !important;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s;
}

.action-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.action-btn.copied {
  border-color: #10b981;
  color: #10b981;
  background: rgba(16, 185, 129, 0.1);
}

.cue-text {
  font-size: 0.96rem;
  line-height: 1.7;
  color: var(--vp-c-text-1);
  margin: 0;
}

.is-relaxed-font .cue-text {
  font-size: 1.07rem;
  line-height: 1.82;
}

/* Sentence-Level Highlight & Click */
.cue-sentence {
  border-radius: 4px;
  transition: background 0.15s ease, color 0.15s ease;
}

.cue-sentence:hover {
  background: rgba(16, 185, 129, 0.08);
}

.cue-sentence.is-active-sentence {
  background: rgba(16, 185, 129, 0.18);
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
  padding: 1px 3px;
}

:deep(.search-highlight) {
  background: rgba(245, 158, 11, 0.28);
  color: inherit;
  border-radius: 3px;
  padding: 0 2px;
}

:deep(.search-highlight.active-match) {
  background: #f59e0b;
  color: #090d16;
  font-weight: 600;
}

/* Bottom Pager */
.tv-bottom-pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--vp-c-divider);
}

.pager-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  text-decoration: none !important;
  transition: border-color 0.15s, transform 0.15s;
}

.dark .pager-card {
  background: #0d1322;
  border-color: #1e293b;
}

.pager-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.pager-card.next {
  text-align: right;
}

.pager-dir {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.pager-title {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  line-height: 1.35;
}

/* Resume Scroll Pill */
.resume-scroll-pill {
  position: fixed;
  bottom: 5.5rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 45;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0.45rem 1rem;
  background: #f59e0b;
  color: #090d16;
  font-weight: 700;
  font-size: 0.82rem;
  border-radius: 9999px;
  border: none;
  box-shadow: 0 6px 18px rgba(245, 158, 11, 0.35);
  cursor: pointer;
}

.pill-svg {
  width: 14px;
  height: 14px;
}

/* Studio-Grade Floating Audio Dock */
.player-toolbar {
  position: fixed;
  bottom: 1.1rem;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 2rem);
  max-width: 880px;
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 14px;
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.45);
  z-index: 50;
  color: #f8fafc;
  transition: left 0.2s cubic-bezier(0.4, 0, 0.2, 1), width 0.2s ease;
}

@media (min-width: 960px) {
  .player-toolbar,
  .resume-scroll-pill {
    left: calc(var(--vp-sidebar-width, 330px) + (100vw - var(--vp-sidebar-width, 330px)) / 2);
  }
  .player-toolbar {
    width: min(880px, calc(100vw - var(--vp-sidebar-width, 330px) - 44px));
  }
}

/* Inset YouTube-Style Segmented Scrubber Shell */
.scrub-shell {
  padding: 6px 14px 0 14px;
}

.scrub-segments-track {
  position: relative;
  width: 100%;
  height: 14px;
  display: flex;
  align-items: center;
  gap: 3px;
  cursor: pointer;
  touch-action: none;
  user-select: none;
}

.scrub-seg {
  position: relative;
  height: 5px;
  min-width: 4px;
  background: rgba(148, 163, 184, 0.24);
  border-radius: 9999px;
  transition: height 0.14s ease, background-color 0.14s ease;
}

.scrub-segments-track:hover .scrub-seg {
  height: 7px;
}

.scrub-seg.is-hovered {
  height: 9px;
  background: rgba(34, 211, 238, 0.34);
}

.scrub-seg.is-current {
  background: rgba(16, 185, 129, 0.26);
}

.scrub-seg-fill {
  position: relative;
  height: 100%;
  background: linear-gradient(90deg, #10b981, #22d3ee);
  border-radius: 9999px;
  transition: width 0.12s linear;
}

.scrub-track {
  position: relative;
  width: 100%;
  height: 5px;
  background: rgba(148, 163, 184, 0.2);
  border-radius: 9999px;
  cursor: pointer;
  transition: height 0.14s ease;
}

.scrub-track:hover {
  height: 7px;
}

.scrub-tick {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  background: rgba(255, 255, 255, 0.35);
  z-index: 2;
  pointer-events: none;
}

.scrub-fill {
  position: relative;
  height: 100%;
  background: linear-gradient(90deg, #10b981, #22d3ee);
  border-radius: 9999px;
  transition: width 0.15s linear;
}

.scrub-thumb {
  position: absolute;
  right: -5px;
  top: 50%;
  transform: translateY(-50%) scale(0);
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #ffffff;
  border: 2px solid #10b981;
  box-shadow: 0 0 8px rgba(16, 185, 129, 0.85);
  pointer-events: none;
  z-index: 3;
  transition: transform 0.12s ease;
}

.scrub-segments-track:hover .scrub-thumb,
.scrub-track:hover .scrub-thumb {
  transform: translateY(-50%) scale(1);
}

.scrub-tooltip {
  position: absolute;
  bottom: 14px;
  transform: translateX(-50%);
  background: #090d16;
  color: #f8fafc;
  border: 1px solid rgba(16, 185, 129, 0.45);
  padding: 3px 9px;
  border-radius: 6px;
  font-size: 0.72rem;
  font-weight: 600;
  max-width: 280px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.5);
  z-index: 10;
}

.scrub-tip-time {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: #34d399;
  font-weight: 700;
}

.scrub-tip-stage {
  margin-left: 4px;
  color: #cbd5e1;
}

/* Controls Row */
.player-body {
  padding: 0.55rem 1rem 0.65rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.player-left,
.player-right-controls {
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.main-play-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 34px;
  padding: 0 14px;
  border-radius: 9999px;
  background: #10b981;
  color: #052e16;
  font-weight: 700;
  font-size: 0.8rem;
  white-space: nowrap;
  flex-shrink: 0;
  border: none;
  cursor: pointer;
  transition: background 0.15s, transform 0.12s;
}

.main-play-btn:hover {
  background: #34d399;
}

.main-play-btn.is-playing {
  background: #f59e0b;
  color: #111827;
}

.player-svg {
  width: 12px;
  height: 12px;
  flex-shrink: 0;
}

.step-cluster {
  display: flex;
  align-items: center;
  gap: 3px;
}

.nav-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.08);
  color: #cbd5e1;
  border: 1px solid rgba(255, 255, 255, 0.1);
  width: 28px;
  height: 28px;
  border-radius: 7px;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.14s;
}

.nav-btn.micro-step {
  font-size: 0.82rem;
  font-weight: 700;
}

.nav-btn:hover {
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
}

.nav-svg {
  width: 13px;
  height: 13px;
}

.time-stage-readout {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: 2px;
}

.current-timestamp-badge {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.76rem;
  color: #cbd5e1;
  white-space: nowrap;
}

.dock-chapters-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.72rem;
  font-weight: 800;
  padding: 4px 9px;
  border-radius: 7px;
  background: rgba(6, 182, 212, 0.14);
  color: #22d3ee;
  border: 1px solid rgba(6, 182, 212, 0.34);
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.dock-chapters-btn:hover,
.dock-chapters-btn.is-open {
  background: rgba(6, 182, 212, 0.26);
  border-color: rgba(34, 211, 238, 0.65);
  color: #67e8f9;
}

.dock-ch-svg {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
}

.dock-ch-arrow {
  font-size: 0.68rem;
  opacity: 0.85;
  transition: transform 0.18s ease;
}

.dock-chapters-btn.is-open .dock-ch-arrow {
  transform: rotate(180deg);
}

.dock-stage-chip {
  font-size: 0.68rem;
  font-weight: 800;
  padding: 2px 6px;
  border-radius: 5px;
  background: rgba(6, 182, 212, 0.16);
  color: #22d3ee;
  border: 1px solid rgba(6, 182, 212, 0.3);
  cursor: pointer;
  white-space: nowrap;
}

.dock-stage-chip:hover {
  background: rgba(6, 182, 212, 0.28);
}

.voice-picker-wrap {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: rgba(30, 41, 59, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 8px;
  padding: 0 6px;
  height: 28px;
}

.mic-svg {
  width: 12px;
  height: 12px;
  color: #94a3b8;
  flex-shrink: 0;
}

.voice-select {
  max-width: 135px;
  background: transparent;
  border: none;
  color: #f8fafc;
  font-size: 0.74rem;
  outline: none;
  cursor: pointer;
}

.voice-select option {
  background: #0f172a;
  color: #f8fafc;
}

.speed-picker-wrap {
  display: inline-flex;
  align-items: center;
  height: 28px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  padding: 0 4px;
  flex-shrink: 0;
}

.speed-select {
  background: transparent;
  border: none;
  color: #e2e8f0;
  font-size: 0.74rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  padding: 0 4px;
  height: 100%;
  outline: none;
  cursor: pointer;
}

.speed-select.is-boosted {
  color: #34d399;
}

.speed-select option {
  background: #0f172a;
  color: #f8fafc;
}

.main-play-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.speech-unsupported-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 14px;
  margin-bottom: 1rem;
  border-radius: 10px;
  font-size: 0.82rem;
  background: rgba(245, 158, 11, 0.12);
  border: 1px solid rgba(245, 158, 11, 0.35);
  color: var(--vp-c-text-1);
}

.dock-icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #94a3b8;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.15s;
}

.dock-icon-btn:hover {
  color: #f8fafc;
  background: rgba(255, 255, 255, 0.14);
}

.dock-icon-btn.is-active {
  background: rgba(16, 185, 129, 0.2);
  border-color: #10b981;
  color: #34d399;
}

@media (max-width: 1080px) {
  .player-body {
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.55rem 0.85rem;
  }
}

@media (max-width: 768px) {
  .tv-bottom-pager {
    grid-template-columns: 1fr;
  }
  .cue-actions {
    opacity: 1;
  }
}

@media (max-width: 640px) {
  .transcript-container {
    padding: 0.5rem 0.55rem 9.5rem 0.55rem;
  }

  /* Stack cue card left rail into compact top bar on narrow phones so text gets 100% width */
  .cue-card {
    flex-direction: column;
    gap: 0.5rem;
    padding: 0.85rem 0.95rem;
  }

  .cue-left {
    flex-direction: row;
    min-width: 0;
    width: 100%;
    gap: 0.65rem;
    padding-top: 0;
  }

  .play-cue-btn {
    width: 32px;
    height: 32px;
  }

  .player-toolbar {
    bottom: max(0.65rem, env(safe-area-inset-bottom, 0px));
    width: calc(100% - 1rem);
  }

  .player-body {
    padding: 0.5rem 0.7rem 0.6rem 0.7rem;
    gap: 0.45rem;
  }

  .player-left,
  .player-right-controls {
    width: 100%;
    justify-content: space-between;
  }

  .main-play-btn {
    height: 34px;
    padding: 0 12px;
  }

  .nav-btn,
  .dock-icon-btn,
  .voice-picker-wrap,
  .speed-picker-wrap {
    height: 32px;
  }

  .nav-btn,
  .dock-icon-btn {
    min-width: 32px;
  }

  .voice-picker-wrap {
    flex: 1;
    min-width: 0;
  }

  .voice-select {
    max-width: 100%;
    width: 100%;
  }

  .resume-scroll-pill {
    bottom: 7.5rem;
  }

  .top-chapter-card {
    min-width: 215px;
    max-width: 265px;
    padding: 8px 10px;
  }

  .scrub-thumb {
    transform: translateY(-50%) scale(0.95);
  }
}

/* Teleported Dock Chapters Popover (Laptop) & Slide-Up Bottom Sheet (Mobile) */
.chapters-popover-backdrop {
  position: fixed;
  inset: 0;
  z-index: 95;
  background: rgba(2, 6, 23, 0.48);
  backdrop-filter: blur(2px);
}

.chapters-dock-sheet {
  position: fixed;
  z-index: 96;
  bottom: calc(88px + env(safe-area-inset-bottom, 0px));
  left: 50%;
  transform: translateX(-50%);
  width: min(560px, calc(100vw - 28px));
  max-height: min(64vh, 520px);
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  border: 1px solid rgba(51, 65, 85, 0.85);
  background: rgba(15, 23, 42, 0.96);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  color: #f8fafc;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(16, 185, 129, 0.14);
  overflow: hidden;
  transition: opacity 0.18s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (min-width: 960px) {
  .chapters-dock-sheet {
    left: calc(var(--vp-sidebar-width, 330px) + (100vw - var(--vp-sidebar-width, 330px)) / 2);
  }
}

:root:not(.dark) .chapters-dock-sheet {
  background: rgba(255, 255, 255, 0.97);
  color: #0f172a;
  border-color: rgba(203, 213, 225, 0.95);
  box-shadow: 0 20px 45px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(16, 185, 129, 0.12);
}

.dock-sheet-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 16px;
  border-bottom: 1px solid rgba(51, 65, 85, 0.6);
  flex-shrink: 0;
}

:root:not(.dark) .dock-sheet-header {
  border-bottom-color: rgba(226, 232, 240, 0.95);
}

.dock-sheet-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  min-width: 0;
}

.dock-sheet-title {
  font-size: 0.92rem;
  font-weight: 800;
  letter-spacing: -0.01em;
}

.dock-sheet-count {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 9999px;
  background: rgba(16, 185, 129, 0.16);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.3);
  white-space: nowrap;
}

:root:not(.dark) .dock-sheet-count {
  color: #047857;
  background: rgba(16, 185, 129, 0.12);
}

.dock-sheet-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.25);
  background: transparent;
  color: #94a3b8;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.dock-sheet-close:hover {
  background: rgba(148, 163, 184, 0.16);
  color: #f8fafc;
  border-color: rgba(148, 163, 184, 0.45);
}

:root:not(.dark) .dock-sheet-close {
  color: #64748b;
}

:root:not(.dark) .dock-sheet-close:hover {
  color: #0f172a;
  background: rgba(148, 163, 184, 0.15);
}

.dock-sheet-list {
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.dock-sheet-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid rgba(51, 65, 85, 0.55);
  background: rgba(30, 41, 59, 0.45);
  color: inherit;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}

.dock-sheet-row:hover {
  border-color: rgba(34, 211, 238, 0.45);
  background: rgba(30, 41, 59, 0.85);
}

.dock-sheet-row.is-active {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.16);
  box-shadow: inset 3px 0 0 #10b981;
}

:root:not(.dark) .dock-sheet-row {
  border-color: rgba(226, 232, 240, 0.95);
  background: #f8fafc;
}

:root:not(.dark) .dock-sheet-row:hover {
  border-color: rgba(6, 182, 212, 0.5);
  background: #f1f5f9;
}

:root:not(.dark) .dock-sheet-row.is-active {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.1);
  box-shadow: inset 3px 0 0 #10b981;
}

.dock-row-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  flex-shrink: 0;
  min-width: 68px;
  padding-top: 1px;
}

.dock-row-stage {
  font-size: 0.68rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  padding: 2px 6px;
  border-radius: 5px;
  background: rgba(6, 182, 212, 0.16);
  color: #22d3ee;
  white-space: nowrap;
}

.dock-sheet-row.is-active .dock-row-stage {
  background: rgba(16, 185, 129, 0.22);
  color: #34d399;
}

:root:not(.dark) .dock-row-stage {
  background: rgba(6, 182, 212, 0.12);
  color: #0891b2;
}

:root:not(.dark) .dock-sheet-row.is-active .dock-row-stage {
  background: rgba(16, 185, 129, 0.16);
  color: #047857;
}

.dock-row-time {
  font-size: 0.72rem;
  font-weight: 600;
  font-family: var(--vp-font-family-mono);
  color: #94a3b8;
  white-space: nowrap;
}

:root:not(.dark) .dock-row-time {
  color: #64748b;
}

.dock-row-body {
  display: flex;
  flex-direction: column;
  gap: 5px;
  flex: 1;
  min-width: 0;
}

.dock-row-title {
  font-size: 0.86rem;
  font-weight: 600;
  line-height: 1.42;
  color: inherit;
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
}

.dock-row-tags {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.dock-row-tag {
  font-size: 0.68rem;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 5px;
  background: rgba(148, 163, 184, 0.14);
  color: #cbd5e1;
}

:root:not(.dark) .dock-row-tag {
  background: rgba(148, 163, 184, 0.16);
  color: #475569;
}

.dock-row-notes {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
  align-self: center;
  padding: 4px 8px;
  border-radius: 7px;
  border: 1px solid rgba(16, 185, 129, 0.35);
  background: rgba(16, 185, 129, 0.12);
  color: #34d399;
  font-size: 0.72rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.dock-row-notes:hover {
  background: rgba(16, 185, 129, 0.24);
  border-color: #10b981;
  color: #6ee7b7;
}

:root:not(.dark) .dock-row-notes {
  color: #047857;
  background: rgba(16, 185, 129, 0.1);
}

:root:not(.dark) .dock-row-notes:hover {
  color: #065f46;
  background: rgba(16, 185, 129, 0.2);
}

.dock-sheet-anim-enter-active,
.dock-sheet-anim-leave-active {
  transition: opacity 0.18s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

.dock-sheet-anim-enter-from,
.dock-sheet-anim-leave-to {
  opacity: 0;
}

.chapters-dock-sheet.dock-sheet-anim-enter-from,
.chapters-dock-sheet.dock-sheet-anim-leave-to,
.dock-sheet-anim-enter-from .chapters-dock-sheet,
.dock-sheet-anim-leave-to .chapters-dock-sheet {
  opacity: 0;
  transform: translate(-50%, 14px) scale(0.98);
}

@media (max-width: 640px) {
  .chapters-dock-sheet {
    left: 0;
    right: 0;
    bottom: 0;
    transform: none;
    width: 100%;
    max-height: 74vh;
    border-radius: 18px 18px 0 0;
    border-left: none;
    border-right: none;
    border-bottom: none;
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }

  .dock-sheet-row {
    padding: 11px 10px;
    gap: 10px;
  }

  .dock-row-left {
    min-width: 58px;
  }

  .chapters-dock-sheet.dock-sheet-anim-enter-from,
  .chapters-dock-sheet.dock-sheet-anim-leave-to,
  .dock-sheet-anim-enter-from .chapters-dock-sheet,
  .dock-sheet-anim-leave-to .chapters-dock-sheet {
    transform: translateY(100%);
  }
}
</style>
