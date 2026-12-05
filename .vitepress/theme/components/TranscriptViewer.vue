<template>
  <div class="transcript-container">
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

        <a :href="backToReportUrl" class="tv-report-btn">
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
          <span v-if="sessionDate" class="badge date-badge">{{ sessionDate }}</span>
        </div>

        <h1 class="transcript-title">{{ cleanDisplayTitle }}</h1>
      </div>

      <!-- Command Controls Row: Search + Match Stepper + Filter Toggle + Time Jump -->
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

        <!-- Jump to Timestamp -->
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
    </header>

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

      <article
        v-for="cue in displayedCues"
        :key="cue.id"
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

        <!-- Center Content -->
        <div class="cue-body">
          <div class="cue-top-meta">
            <span class="cue-index">#{{ String(cue.originalIndex + 1).padStart(2, '0') }}</span>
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

          <p class="cue-text" v-html="highlightSearchMatch(cue)"></p>
        </div>
      </article>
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

    <!-- Floating Resume Auto-Scroll Pill (Sidebar-aware centered) -->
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

    <!-- Sticky Floating Audio Player Bar (Sidebar-aware centered + Scrubbable Timeline) -->
    <div v-if="!loading && cues.length > 0" class="player-toolbar">
      <!-- Clickable Progress Scrubber along top edge -->
      <div
        class="scrub-track"
        ref="scrubTrackRef"
        @click="handleScrubClick"
        @mousemove="handleScrubHover"
        @mouseleave="scrubPreview = null"
        role="slider"
        :aria-valuemin="0"
        :aria-valuemax="cues.length - 1"
        :aria-valuenow="activeCueIndex"
        aria-label="Lecture progress scrubber"
      >
        <div class="scrub-fill" :style="{ width: progressPercent + '%' }"></div>
        <div v-if="scrubPreview" class="scrub-tooltip" :style="{ left: scrubPreview.percent + '%' }">
          {{ scrubPreview.timestamp }}
        </div>
      </div>

      <div class="player-body">
        <div class="player-left">
          <button
            @click="togglePlay"
            class="main-play-btn"
            :class="{ 'is-playing': isPlaying }"
            title="Play / Pause (Space)"
          >
            <svg v-if="isPlaying" class="player-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
            <svg v-else class="player-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
            <span>{{ isPlaying ? 'Pause' : 'Read Aloud' }}</span>
          </button>

          <button @click="jumpPreviousCue" class="nav-btn" title="Previous Paragraph (←)" aria-label="Previous paragraph">
            <svg class="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polygon points="19 20 9 12 19 4 19 20" />
              <line x1="5" x2="5" y1="19" y2="5" />
            </svg>
          </button>
          <button @click="jumpNextCue" class="nav-btn" title="Next Paragraph (→)" aria-label="Next paragraph">
            <svg class="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polygon points="5 4 15 12 5 20 5 4" />
              <line x1="19" x2="19" y1="5" y2="19" />
            </svg>
          </button>

          <div class="current-timestamp-badge">
            {{ currentTimestampDisplay }}
          </div>
        </div>

        <div class="player-center">
          <div class="control-group">
            <label class="control-label">Voice</label>
            <select v-model="selectedVoiceName" class="voice-select" aria-label="Select text-to-speech voice">
              <option v-for="voice in availableVoices" :key="voice.name" :value="voice.name">
                {{ voice.label }}
              </option>
            </select>
          </div>

          <div class="control-group">
            <label class="control-label">Speed</label>
            <div class="speed-buttons">
              <button
                v-for="rate in [1.0, 1.25, 1.5, 1.75, 2.0]"
                :key="rate"
                @click="setRate(rate)"
                class="speed-btn"
                :class="{ 'active-speed': playbackRate === rate }"
              >
                {{ rate }}x
              </button>
            </div>
          </div>
        </div>

        <div class="player-right">
          <label class="toggle-container" title="Automatically scroll to keep spoken paragraph visible">
            <input type="checkbox" v-model="autoScroll" />
            <span class="toggle-label">Auto-scroll</span>
          </label>
        </div>
      </div>
    </div>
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

// Audio Playback states
const activeCueIndex = ref(0)
const isPlaying = ref(false)
const playbackRate = ref(1.25)
const selectedVoiceName = ref('')
const availableVoices = ref([])
const autoScroll = ref(true)
const userScrolledAway = ref(false)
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

// Sibling navigation from manifest
const siblingList = computed(() => manifestData[props.course.toLowerCase()] || [])
const currentSiblingIdx = computed(() =>
  siblingList.value.findIndex(item => item.lectureId.toLowerCase() === props.lectureId.toLowerCase())
)
const prevLecture = computed(() =>
  currentSiblingIdx.value > 0 ? siblingList.value[currentSiblingIdx.value - 1] : null
)
const nextLecture = computed(() =>
  currentSiblingIdx.value >= 0 && currentSiblingIdx.value < siblingList.value.length - 1
    ? siblingList.value[currentSiblingIdx.value + 1]
    : null
)

// Cues indexed once for fast lookups
const indexedCues = computed(() => cues.value.map((c, idx) => ({ ...c, originalIndex: idx })))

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

function highlightSearchMatch(cue) {
  const safeText = escapeHtml(cue.text)
  const q = searchQuery.value.trim()
  if (!q) return safeText
  const escapedQuery = escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const regex = new RegExp(`(${escapedQuery})`, 'gi')
  const cls = isMatchFocused(cue.id) ? 'search-highlight active-match' : 'search-highlight'
  return safeText.replace(regex, `<mark class="${cls}">$1</mark>`)
}

// Reset match cursor and scroll to first match on query change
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

// ==========================================
// Deep-Link & Timestamp Jumping
// ==========================================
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
  const cue = cues.value[closestIdx]
  if (cue) {
    targetCueId.value = cue.id
    scrollToCueId(cue.id)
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
    speakCue(activeCueIndex.value)
  }
}

function checkUrlTimestamp() {
  if (!inBrowser) return
  const params = new URLSearchParams(window.location.search)
  const t = params.get('t') || window.location.hash.replace('#t=', '')
  const targetSeconds = parseTimeToSeconds(t)
  if (targetSeconds !== null) {
    setTimeout(() => jumpToSeconds(targetSeconds), 120)
  }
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
function loadVoices() {
  if (!inBrowser || !('speechSynthesis' in window)) return
  const voices = window.speechSynthesis.getVoices()
  if (!voices || !voices.length) return

  const list = []
  voices.forEach(v => {
    let label = `${v.name} (${v.lang})`
    let priority = 10

    if (v.lang === 'en-IN') {
      priority = 1
      label = `🇮🇳 ${v.name} [English India]`
    } else if (v.lang === 'hi-IN') {
      priority = 2
      label = `🇮🇳 ${v.name} [Hindi]`
    } else if (v.lang.startsWith('en')) {
      priority = 5
      label = `${v.name} (${v.lang})`
    }
    list.push({ voice: v, name: v.name, label, priority })
  })

  list.sort((a, b) => a.priority - b.priority)
  availableVoices.value = list

  if (list.length > 0 && !selectedVoiceName.value) {
    selectedVoiceName.value = list[0].name
  }
}

// Split long paragraphs on sentence boundaries so Chrome/Edge SpeechSynthesis never stalls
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

function speakCue(index) {
  if (!inBrowser || !('speechSynthesis' in window)) return
  if (!isPlaying.value) return
  if (index >= cues.value.length) {
    isPlaying.value = false
    return
  }

  playbackSessionId++
  const currentSession = playbackSessionId

  activeCueIndex.value = index
  const cue = cues.value[index]

  if (autoScroll.value && !userScrolledAway.value) {
    scrollToCueId(cue.id)
  }

  window.speechSynthesis.cancel()

  const chunks = chunkCueText(cue.text)

  const speakChunk = (chunkIdx) => {
    if (!isPlaying.value || currentSession !== playbackSessionId) return
    if (chunkIdx >= chunks.length) {
      speakCue(index + 1)
      return
    }

    utterance = new SpeechSynthesisUtterance(chunks[chunkIdx])
    utterance.rate = playbackRate.value

    const matched = availableVoices.value.find(v => v.name === selectedVoiceName.value)
    if (matched && matched.voice) {
      utterance.voice = matched.voice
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

  speakChunk(0)
}

function togglePlay() {
  if (isPlaying.value) {
    pauseSpeech()
  } else {
    isPlaying.value = true
    speakCue(activeCueIndex.value || 0)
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
  activeCueIndex.value = cue.originalIndex
  userScrolledAway.value = false
  isPlaying.value = true
  speakCue(cue.originalIndex)
}

function setRate(rate) {
  playbackRate.value = rate
  if (isPlaying.value) {
    speakCue(activeCueIndex.value)
  }
}

function jumpNextCue() {
  if (activeCueIndex.value < cues.value.length - 1) {
    activeCueIndex.value++
    userScrolledAway.value = false
    if (isPlaying.value) speakCue(activeCueIndex.value)
    else scrollToActiveCue()
  }
}

function jumpPreviousCue() {
  if (activeCueIndex.value > 0) {
    activeCueIndex.value--
    userScrolledAway.value = false
    if (isPlaying.value) speakCue(activeCueIndex.value)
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

// Scrubber bar interactions
function getScrubCueIndex(e) {
  if (!scrubTrackRef.value || cues.value.length === 0) return 0
  const rect = scrubTrackRef.value.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
  return Math.round(ratio * (cues.value.length - 1))
}

function handleScrubHover(e) {
  if (cues.value.length === 0) return
  const rect = scrubTrackRef.value.getBoundingClientRect()
  const percent = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100))
  const idx = getScrubCueIndex(e)
  scrubPreview.value = {
    percent,
    timestamp: cues.value[idx]?.timestamp || '0:00'
  }
}

function handleScrubClick(e) {
  const idx = getScrubCueIndex(e)
  activeCueIndex.value = idx
  userScrolledAway.value = false
  if (isPlaying.value) {
    speakCue(idx)
  } else {
    scrollToActiveCue()
  }
}

// Detect genuine user manual scrolling ONLY (ignores programmatic scrollIntoView)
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
    jumpNextCue()
  } else if (e.code === 'ArrowLeft') {
    e.preventDefault()
    jumpPreviousCue()
  }
}

async function loadTranscriptData() {
  loading.value = true
  error.value = null
  pauseSpeech()
  clearSearch()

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
  margin-bottom: 1.75rem;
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

.date-badge {
  color: #0891b2;
  background: rgba(6, 182, 212, 0.1);
  border-color: rgba(6, 182, 212, 0.22);
}

.dark .date-badge {
  color: #22d3ee;
}

.transcript-title {
  font-size: 1.65rem !important;
  font-weight: 800 !important;
  color: var(--vp-c-text-1);
  margin: 0 0 1.25rem 0 !important;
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
  flex: 1 1 240px;
  max-width: 340px;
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

.time-jump-form {
  display: flex;
  align-items: center;
  gap: 4px;
}

.time-jump-input {
  width: 122px;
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
  transition: all 0.18s ease;
  cursor: pointer;
}

.dark .cue-card {
  background: #0d1322;
  border-color: #1e293b;
}

.cue-card:hover {
  border-color: rgba(16, 185, 129, 0.45);
}

.cue-active {
  background: rgba(16, 185, 129, 0.07) !important;
  border-color: rgba(16, 185, 129, 0.45) !important;
  border-left: 4px solid #10b981 !important;
  box-shadow: 0 4px 14px rgba(16, 185, 129, 0.08);
}

.cue-match-focus {
  border-color: #f59e0b !important;
  box-shadow: 0 0 0 1px rgba(245, 158, 11, 0.35);
}

.cue-target {
  animation: targetPulse 1.1s ease-in-out 3;
  border-color: #06b6d4 !important;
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
  margin-bottom: 4px;
}

.cue-index {
  font-size: 0.68rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 600;
  color: var(--vp-c-text-3);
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

/* Resume Scroll Pill (Centered relative to reading column on desktop) */
.resume-scroll-pill {
  position: fixed;
  bottom: 5.75rem;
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

/* Floating Audio Dock (Centered inside reading area on desktop) */
.player-toolbar {
  position: fixed;
  bottom: 1.15rem;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 2rem);
  max-width: 860px;
  background: rgba(15, 23, 42, 0.94);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 14px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  z-index: 50;
  color: #f8fafc;
  overflow: visible;
  transition: left 0.2s cubic-bezier(0.4, 0, 0.2, 1), width 0.2s ease;
}

@media (min-width: 960px) {
  .player-toolbar,
  .resume-scroll-pill {
    left: calc(var(--vp-sidebar-width, 330px) + (100vw - var(--vp-sidebar-width, 330px)) / 2);
  }
  .player-toolbar {
    width: min(860px, calc(100vw - var(--vp-sidebar-width, 330px) - 48px));
  }
}

/* Interactive Scrubber Bar */
.scrub-track {
  position: relative;
  width: 100%;
  height: 6px;
  background: rgba(148, 163, 184, 0.2);
  border-top-left-radius: 14px;
  border-top-right-radius: 14px;
  cursor: pointer;
  transition: height 0.15s ease;
}

.scrub-track:hover {
  height: 8px;
}

.scrub-fill {
  height: 100%;
  background: linear-gradient(90deg, #10b981, #22d3ee);
  border-top-left-radius: 14px;
  transition: width 0.15s linear;
}

.scrub-tooltip {
  position: absolute;
  bottom: 12px;
  transform: translateX(-50%);
  background: #090d16;
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.45);
  padding: 2px 7px;
  border-radius: 5px;
  font-size: 0.7rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 700;
  pointer-events: none;
  white-space: nowrap;
}

.player-body {
  padding: 0.65rem 1.15rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
}

.player-left,
.player-center,
.player-right {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.main-play-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0.42rem 1rem;
  border-radius: 9999px;
  background: #10b981;
  color: #052e16;
  font-weight: 700;
  font-size: 0.82rem;
  border: none;
  cursor: pointer;
  transition: background 0.15s;
}

.main-play-btn:hover {
  background: #34d399;
}

.main-play-btn.is-playing {
  background: #f59e0b;
  color: #111827;
}

.player-svg {
  width: 13px;
  height: 13px;
}

.nav-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.08);
  color: #cbd5e1;
  border: 1px solid rgba(255, 255, 255, 0.1);
  width: 30px;
  height: 30px;
  border-radius: 8px;
  cursor: pointer;
}

.nav-btn:hover {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

.nav-svg {
  width: 14px;
  height: 14px;
}

.current-timestamp-badge {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.78rem;
  color: #94a3b8;
  white-space: nowrap;
}

.control-group {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.control-label {
  font-size: 0.72rem;
  color: #94a3b8;
  font-weight: 600;
}

.voice-select {
  max-width: 145px;
  background: rgba(30, 41, 59, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #f8fafc;
  font-size: 0.74rem;
  padding: 0.25rem 0.4rem;
  border-radius: 6px;
  outline: none;
}

.speed-buttons {
  display: flex;
  gap: 0.2rem;
}

.speed-btn {
  padding: 0.2rem 0.42rem;
  font-size: 0.7rem;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #94a3b8;
  border-radius: 5px;
  cursor: pointer;
}

.speed-btn.active-speed {
  background: #10b981;
  color: #052e16;
  border-color: #10b981;
}

.toggle-container {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  cursor: pointer;
}

.toggle-label {
  font-size: 0.74rem;
  color: #cbd5e1;
  white-space: nowrap;
}

@media (max-width: 768px) {
  .player-body {
    flex-direction: column;
    gap: 0.55rem;
    padding: 0.65rem 0.85rem;
  }
  .player-center {
    flex-wrap: wrap;
    justify-content: center;
  }
  .tv-bottom-pager {
    grid-template-columns: 1fr;
  }
  .cue-actions {
    opacity: 1;
  }
}
</style>
