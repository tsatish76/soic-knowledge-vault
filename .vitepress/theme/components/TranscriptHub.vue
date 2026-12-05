<script setup>
import { ref, computed, onMounted } from 'vue'
import { inBrowser } from 'vitepress'
import manifestData from '../../transcripts-manifest.json'

const COURSE_META = {
  chk: {
    code: 'CHK',
    name: 'TVGP Framework Checklist',
    accent: 'emerald',
    desc: 'Theme screening, growth catalysts, promoter forensics & financial modelling'
  },
  cc: {
    code: 'CC',
    name: 'TVGP Crash Course',
    accent: 'amber',
    desc: 'Foundations of multibaggers, financial statements, exits & valuation'
  },
  fa: {
    code: 'FA',
    name: 'Mastering Fundamental Analysis',
    accent: 'cyan',
    desc: 'Deep forensic analysis, balance sheets, cash flows & stock research'
  },
  vp: {
    code: 'V&P',
    name: 'Corporate Valuation & Strategy',
    accent: 'indigo',
    desc: 'Sector multiples, Buffett framework, Reverse DCF & portfolio sizing'
  },
  bf: {
    code: 'BF',
    name: 'Behavioural Finance',
    accent: 'rose',
    desc: 'System 1 vs System 2, FOMO, biases, anchoring & incentive alignment'
  },
  bs: {
    code: 'BS',
    name: 'Buy Sell — When to Buy & Sell',
    accent: 'teal',
    desc: 'Stage analysis, V-Stop, ADX, CRS, volumes & sector rotation'
  },
  fas: {
    code: 'FAS',
    name: 'Filter A Stock',
    accent: 'violet',
    desc: 'StockScans, domestic & international screeners, CANSLIM & falling knives'
  },
  ai: {
    code: 'AI',
    name: 'AI-Powered Investor',
    accent: 'cyan',
    desc: 'LLM guardrails, StockScans CSV triage, Bull/Bear/Base models & Claude Skills'
  }
}

const COURSE_ORDER = ['chk', 'cc', 'fa', 'vp', 'bf', 'bs', 'fas', 'ai']

const activeCourse = ref('all')
const searchQuery = ref('')
const progressMap = ref({})
const recentListening = ref(null)

function parseDurationSeconds(dur) {
  if (!dur) return 0
  const parts = dur.split(':').map(Number)
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2]
  if (parts.length === 2) return parts[0] * 60 + parts[1]
  return 0
}

function formatTotalHours(seconds) {
  const hrs = Math.floor(seconds / 3600)
  const mins = Math.round((seconds % 3600) / 60)
  if (hrs > 0) return `${hrs}h ${mins}m`
  return `${mins}m`
}

function extractTitleParts(rawTitle, lectureId) {
  const raw = String(rawTitle || '').trim()
  const dateMatch = raw.match(/^(\d{2}\.\d{2}\.\d{2})\s+(.*)$/)
  const sessionDate = dateMatch ? dateMatch[1] : null
  const cleanTitle = (dateMatch ? dateMatch[2] : raw)
    .replace(/\s*\|\s*/g, ' — ')
    .replace(/\s{2,}/g, ' ')
    .trim()

  const lecMatch = lectureId.match(/lec(\d+)/i)
  const lecNum = lecMatch ? lecMatch[1].padStart(2, '0') : ''
  return { sessionDate, cleanTitle, lecNum }
}

const courseGroups = computed(() => {
  return COURSE_ORDER.filter(sub => manifestData[sub] && manifestData[sub].length > 0).map(sub => {
    const meta = COURSE_META[sub] || {
      code: sub.toUpperCase(),
      name: sub.toUpperCase(),
      accent: 'emerald',
      desc: ''
    }
    const items = manifestData[sub].map(item => {
      const { sessionDate, cleanTitle, lecNum } = extractTitleParts(item.lectureTitle, item.lectureId)
      return {
        ...item,
        sub,
        courseCode: meta.code,
        accent: meta.accent,
        lecNum,
        shortLabel: lecNum ? `${meta.code}-${lecNum}` : item.lectureId,
        sessionDate,
        cleanTitle,
        chaptersCount: Array.isArray(item.chapters) ? item.chapters.length : 0,
        reportUrl: `/courses/${sub}/${item.lectureId}_Report`
      }
    })
    const totalSeconds = items.reduce((acc, it) => acc + parseDurationSeconds(it.duration), 0)
    const totalCues = items.reduce((acc, it) => acc + (it.totalCues || 0), 0)

    return {
      sub,
      ...meta,
      items,
      count: items.length,
      totalHours: formatTotalHours(totalSeconds),
      totalCues
    }
  })
})

const globalStats = computed(() => {
  let totalLectures = 0
  let totalSeconds = 0
  let totalCues = 0
  courseGroups.value.forEach(g => {
    totalLectures += g.count
    totalCues += g.totalCues
    g.items.forEach(it => {
      totalSeconds += parseDurationSeconds(it.duration)
    })
  })
  return {
    courses: courseGroups.value.length,
    lectures: totalLectures,
    hours: Math.round(totalSeconds / 3600),
    cues: totalCues.toLocaleString('en-US')
  }
})

const filteredGroups = computed(() => {
  const q = searchQuery.value.toLowerCase().trim()

  return courseGroups.value
    .filter(g => activeCourse.value === 'all' || g.sub === activeCourse.value)
    .map(g => {
      if (!q) return g
      const matchingItems = g.items.filter(item =>
        item.cleanTitle.toLowerCase().includes(q) ||
        item.lectureId.toLowerCase().includes(q) ||
        item.shortLabel.toLowerCase().includes(q) ||
        g.name.toLowerCase().includes(q) ||
        g.code.toLowerCase().includes(q)
      )
      return { ...g, items: matchingItems }
    })
    .filter(g => g.items.length > 0)
})

const visibleCount = computed(() =>
  filteredGroups.value.reduce((acc, g) => acc + g.items.length, 0)
)

function selectCourse(sub) {
  activeCourse.value = sub
  if (inBrowser) {
    const url = new URL(window.location.href)
    if (sub === 'all') {
      url.searchParams.delete('course')
    } else {
      url.searchParams.set('course', sub)
    }
    window.history.replaceState(null, '', url.toString())
  }
}

function clearFilters() {
  activeCourse.value = 'all'
  searchQuery.value = ''
  if (inBrowser) {
    const url = new URL(window.location.href)
    url.searchParams.delete('course')
    window.history.replaceState(null, '', url.toString())
  }
}

function loadSavedProgress() {
  if (!inBrowser) return
  try {
    const map = {}
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k && k.startsWith('soic-transcript-progress:')) {
        const id = k.replace('soic-transcript-progress:', '')
        const parsed = JSON.parse(localStorage.getItem(k) || 'null')
        if (parsed && typeof parsed.percent === 'number' && parsed.percent > 0) {
          map[id] = parsed
        }
      }
    }
    progressMap.value = map

    const lastRaw = localStorage.getItem('soic-transcript-last')
    if (lastRaw) {
      const last = JSON.parse(lastRaw)
      if (last && last.pageUrl && last.seconds > 15 && last.percent < 98) {
        recentListening.value = last
      }
    }
  } catch (e) {
    // ignore storage errors
  }
}

onMounted(() => {
  if (inBrowser) {
    const params = new URLSearchParams(window.location.search)
    const c = params.get('course')
    if (c && COURSE_META[c.toLowerCase()]) {
      activeCourse.value = c.toLowerCase()
    }
    loadSavedProgress()
  }
})
</script>

<template>
  <div class="thub-root">
    <!-- Top Hero Banner -->
    <header class="thub-hero">
      <div class="thub-hero-text">
        <div class="thub-eyebrow">
          <svg class="eyebrow-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" x2="12" y1="19" y2="22" />
          </svg>
          <span>Interactive Audio Reader & Timestamp Library</span>
        </div>
        <h1 class="thub-title">SOIC Lecture Transcripts</h1>
        <p class="thub-subtitle">
          Timestamped verbatim lecture transcripts with synchronized browser Read-Aloud playback,
          match-stepping search, 1-click citations, and direct links back to D1 structured reports.
        </p>
      </div>

      <!-- KPI Strip -->
      <div class="thub-kpi-grid">
        <div class="kpi-card">
          <div class="kpi-value">{{ globalStats.courses }}</div>
          <div class="kpi-label">Courses</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-value">{{ globalStats.lectures }}</div>
          <div class="kpi-label">Lectures</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-value">{{ globalStats.hours }}h+</div>
          <div class="kpi-label">Audio Content</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-value">{{ globalStats.cues }}</div>
          <div class="kpi-label">Indexed Cues</div>
        </div>
      </div>
    </header>

    <!-- Continue Listening Strip (when saved progress exists) -->
    <div v-if="recentListening" class="thub-continue-banner">
      <div class="continue-left">
        <span class="continue-pill">Continue Listening</span>
        <div class="continue-info">
          <strong>{{ recentListening.lectureId }}</strong> · {{ recentListening.title }}
          <span class="continue-meta">
            at {{ recentListening.timestamp }}
            <template v-if="recentListening.stageTitle"> · {{ recentListening.stageTitle }}</template>
            ({{ recentListening.percent }}%)
          </span>
        </div>
      </div>
      <a
        :href="`${recentListening.pageUrl}?t=${recentListening.seconds}`"
        class="continue-btn"
      >
        <svg class="btn-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <polygon points="6 4 20 12 6 20 6 4" />
        </svg>
        Resume
      </a>
    </div>

    <!-- Filter & Search Command Toolbar -->
    <div class="thub-toolbar">
      <div class="thub-pills" role="tablist" aria-label="Filter transcripts by course">
        <button
          class="course-pill"
          :class="{ 'is-active': activeCourse === 'all' }"
          @click="selectCourse('all')"
        >
          <span>All</span>
          <span class="pill-count">{{ globalStats.lectures }}</span>
        </button>
        <button
          v-for="g in courseGroups"
          :key="g.sub"
          class="course-pill"
          :class="[`accent-${g.accent}`, { 'is-active': activeCourse === g.sub }]"
          @click="selectCourse(g.sub)"
          :title="g.name"
        >
          <span class="pill-dot"></span>
          <span>{{ g.code }}</span>
          <span class="pill-count">{{ g.count }}</span>
        </button>
      </div>

      <div class="thub-search-wrap">
        <svg class="search-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          class="thub-search-input"
          placeholder="Search lectures, frameworks, topics..."
          aria-label="Search transcripts"
        />
        <button
          v-if="searchQuery"
          class="thub-clear-btn"
          @click="searchQuery = ''"
          aria-label="Clear search"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Active Filter Result Meta -->
    <div v-if="activeCourse !== 'all' || searchQuery" class="thub-result-bar">
      <span>
        Showing <strong>{{ visibleCount }}</strong> of {{ globalStats.lectures }} transcripts
        <template v-if="searchQuery"> matching “{{ searchQuery }}”</template>
      </span>
      <button class="reset-link" @click="clearFilters">Reset filters</button>
    </div>

    <!-- Empty State -->
    <div v-if="filteredGroups.length === 0" class="thub-empty">
      <div class="empty-icon">🔍</div>
      <h3>No matching transcripts found</h3>
      <p>Try clearing your search term or switching back to all courses.</p>
      <button class="reset-btn" @click="clearFilters">Show All {{ globalStats.lectures }} Transcripts</button>
    </div>

    <!-- Course Sections & Lecture Grid -->
    <section
      v-for="group in filteredGroups"
      :key="group.sub"
      :id="`course-${group.sub}`"
      class="thub-section"
    >
      <div class="section-header">
        <div class="section-title-block">
          <span class="section-code-pill" :class="`accent-${group.accent}`">{{ group.code }}</span>
          <div>
            <h2 class="section-heading">{{ group.name }}</h2>
            <p class="section-desc">{{ group.desc }}</p>
          </div>
        </div>
        <div class="section-meta-pills">
          <span class="meta-stat">{{ group.items.length }} {{ group.items.length === 1 ? 'Lecture' : 'Lectures' }}</span>
          <span class="meta-stat">{{ group.totalHours }}</span>
          <a :href="`/courses/${group.sub}/`" class="overview-link">Course Overview →</a>
        </div>
      </div>

      <div class="thub-grid">
        <article
          v-for="item in group.items"
          :key="item.lectureId"
          class="t-card"
          :class="`accent-${item.accent}`"
        >
          <div class="t-card-top">
            <span class="t-id-badge">{{ item.shortLabel }}</span>
            <div class="t-meta-right">
              <span v-if="item.sessionDate" class="t-date-chip">{{ item.sessionDate }}</span>
              <span class="t-duration-chip">
                <svg class="mini-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {{ item.duration }}
              </span>
            </div>
          </div>

          <a :href="item.pageUrl" class="t-card-title">{{ item.cleanTitle }}</a>

          <!-- Mini Listening Progress Bar if started -->
          <div v-if="progressMap[item.lectureId]" class="t-progress-wrap">
            <div class="t-progress-track">
              <div class="t-progress-fill" :style="{ width: Math.min(100, progressMap[item.lectureId].percent) + '%' }"></div>
            </div>
            <span class="t-progress-label">
              {{ progressMap[item.lectureId].timestamp }} ({{ progressMap[item.lectureId].percent }}%)
            </span>
          </div>

          <div class="t-card-footer">
            <span class="t-cues-label">
              {{ item.totalCues }} cues<template v-if="item.chaptersCount"> · {{ item.chaptersCount }} stages</template>
            </span>
            <div class="t-card-actions">
              <a :href="item.reportUrl" class="t-btn secondary" title="Open Detailed Lecture Report (D1)">
                <svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                </svg>
                Report
              </a>
              <a
                :href="progressMap[item.lectureId] ? `${item.pageUrl}?t=${progressMap[item.lectureId].seconds}` : item.pageUrl"
                class="t-btn primary"
                :title="progressMap[item.lectureId] ? 'Resume Listening & Reading' : 'Open Interactive Transcript & Audio Player'"
              >
                <svg class="btn-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                {{ progressMap[item.lectureId] ? 'Resume' : 'Listen & Read' }}
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.thub-root {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0.5rem 0 3rem 0;
}

/* Hero Banner */
.thub-hero {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.5rem 1.75rem;
  margin-bottom: 1.5rem;
  border-radius: 16px;
  background: var(--vp-c-bg-soft, #f8fafc);
  border: 1px solid var(--vp-c-border, #e2e8f0);
}

.dark .thub-hero {
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(13, 19, 34, 0.95) 100%);
  border-color: #1e293b;
}

.thub-hero-text {
  flex: 1;
  min-width: 280px;
}

.thub-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--vp-c-brand-1, #10b981);
  margin-bottom: 0.5rem;
}

.eyebrow-svg {
  width: 14px;
  height: 14px;
}

.thub-title {
  margin: 0 0 0.45rem 0 !important;
  font-size: 1.85rem !important;
  font-weight: 800 !important;
  letter-spacing: -0.02em;
  line-height: 1.2 !important;
  color: var(--vp-c-text-1);
  border-top: none !important;
  padding-top: 0 !important;
}

.thub-subtitle {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  max-width: 620px;
}

/* KPI Grid */
.thub-kpi-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(105px, 1fr));
  gap: 10px;
}

.kpi-card {
  background: var(--vp-c-bg, #ffffff);
  border: 1px solid var(--vp-c-divider, #e2e8f0);
  border-radius: 12px;
  padding: 0.75rem 1rem;
  text-align: center;
}

.dark .kpi-card {
  background: rgba(9, 13, 22, 0.75);
  border-color: #1e293b;
}

.kpi-value {
  font-size: 1.25rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-1);
  line-height: 1.2;
}

.kpi-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--vp-c-text-3);
  margin-top: 2px;
}

/* Sticky Command Toolbar */
.thub-toolbar {
  position: sticky;
  top: calc(var(--vp-nav-height, 64px) + 8px);
  z-index: 15;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  margin-bottom: 1.25rem;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--vp-c-border, #e2e8f0);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
}

.dark .thub-toolbar {
  background: rgba(15, 23, 42, 0.88);
  border-color: #1e293b;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
}

.thub-pills {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.course-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 600;
  background: var(--vp-c-bg-soft, #f1f5f9);
  border: 1px solid var(--vp-c-divider, #e2e8f0);
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: all 0.16s ease;
}

.dark .course-pill {
  background: rgba(30, 41, 59, 0.55);
  border-color: #334155;
  color: #94a3b8;
}

.course-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.course-pill.is-active {
  background: rgba(16, 185, 129, 0.14);
  border-color: #10b981;
  color: #047857;
}

.dark .course-pill.is-active {
  background: rgba(16, 185, 129, 0.18);
  border-color: #34d399;
  color: #34d399;
}

.pill-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background: currentColor;
  opacity: 0.75;
}

.pill-count {
  font-size: 0.68rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  opacity: 0.75;
  padding: 0 4px;
  border-radius: 4px;
  background: rgba(148, 163, 184, 0.15);
}

/* Search Input */
.thub-search-wrap {
  position: relative;
  display: flex;
  align-items: center;
  min-width: 240px;
  flex: 0 1 300px;
}

.search-svg {
  position: absolute;
  left: 10px;
  width: 15px;
  height: 15px;
  color: var(--vp-c-text-3);
  pointer-events: none;
}

.thub-search-input {
  width: 100%;
  padding: 6px 30px 6px 32px;
  font-size: 0.82rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider, #cbd5e1);
  background: var(--vp-c-bg, #ffffff);
  color: var(--vp-c-text-1);
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.dark .thub-search-input {
  background: #090d16;
  border-color: #334155;
}

.thub-search-input:focus {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.15);
}

.thub-clear-btn {
  position: absolute;
  right: 8px;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--vp-c-text-3);
  cursor: pointer;
}

.thub-clear-btn svg {
  width: 13px;
  height: 13px;
}

.thub-result-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
  margin-bottom: 1rem;
  padding: 0 4px;
}

.reset-link {
  background: transparent;
  border: none;
  color: var(--vp-c-brand-1);
  font-weight: 600;
  cursor: pointer;
  font-size: 0.8rem;
}

.reset-link:hover {
  text-decoration: underline;
}

/* Empty State */
.thub-empty {
  text-align: center;
  padding: 3rem 1.5rem;
  border-radius: 14px;
  border: 1px dashed var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}

.empty-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.reset-btn {
  margin-top: 1rem;
  padding: 7px 16px;
  border-radius: 8px;
  background: var(--vp-c-brand-1);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.82rem;
  border: none;
  cursor: pointer;
}

/* Course Section */
.thub-section {
  margin-bottom: 2.5rem;
}

.section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.section-title-block {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.section-code-pill {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.78rem;
  font-weight: 800;
  padding: 4px 10px;
  border-radius: 8px;
  margin-top: 2px;
  background: rgba(16, 185, 129, 0.14);
  color: #059669;
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.dark .section-code-pill {
  color: #34d399;
}

.section-heading {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1.2rem !important;
  font-weight: 700 !important;
  color: var(--vp-c-text-1);
}

.section-desc {
  margin: 2px 0 0 0;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
}

.section-meta-pills {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.meta-stat {
  font-size: 0.74rem;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 9999px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}

.overview-link {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  margin-left: 4px;
}

.overview-link:hover {
  text-decoration: underline;
}

/* Card Grid */
.thub-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 14px;
}

.t-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 16px 18px;
  border-radius: 12px;
  background: var(--vp-c-bg-soft, #f8fafc);
  border: 1px solid var(--vp-c-border, #e2e8f0);
  transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}

.dark .t-card {
  background: #0d1322;
  border-color: #1e293b;
}

.t-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px -4px rgba(16, 185, 129, 0.12);
}

.t-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.t-id-badge {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 6px;
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
  border: 1px solid rgba(16, 185, 129, 0.25);
}

.dark .t-id-badge {
  color: #34d399;
}

.t-meta-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

.t-date-chip {
  font-size: 0.7rem;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 5px;
  background: rgba(6, 182, 212, 0.1);
  color: #0891b2;
  border: 1px solid rgba(6, 182, 212, 0.2);
}

.dark .t-date-chip {
  color: #22d3ee;
}

.t-duration-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.72rem;
  color: var(--vp-c-text-2);
}

.mini-svg {
  width: 12px;
  height: 12px;
  opacity: 0.75;
}

.t-card-title {
  font-size: 0.96rem;
  font-weight: 600;
  line-height: 1.45;
  color: var(--vp-c-text-1) !important;
  text-decoration: none !important;
  margin-bottom: 14px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.t-card-title:hover {
  color: var(--vp-c-brand-1) !important;
}

.t-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 10px;
  margin-top: auto;
  border-top: 1px solid var(--vp-c-divider);
}

.t-cues-label {
  font-size: 0.74rem;
  color: var(--vp-c-text-3);
  font-weight: 500;
}

.t-card-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.t-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
  text-decoration: none !important;
  transition: all 0.15s ease;
}

.btn-svg {
  width: 12px;
  height: 12px;
}

.t-btn.secondary {
  background: transparent;
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.t-btn.secondary:hover {
  background: var(--vp-c-bg-mute);
  color: var(--vp-c-text-1);
}

.t-btn.primary {
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
  border: 1px solid rgba(16, 185, 129, 0.28);
}

.dark .t-btn.primary {
  color: #34d399;
}

.t-btn.primary:hover {
  background: #10b981;
  color: #ffffff;
  border-color: #10b981;
}

.dark .t-btn.primary:hover {
  color: #090d16;
}

/* Color Accent Variants for Course Code Badges */
.accent-cyan .section-code-pill,
.accent-cyan .t-id-badge {
  background: rgba(6, 182, 212, 0.12);
  color: #0891b2;
  border-color: rgba(6, 182, 212, 0.28);
}
.dark .accent-cyan .section-code-pill,
.dark .accent-cyan .t-id-badge {
  color: #22d3ee;
}

.accent-amber .section-code-pill,
.accent-amber .t-id-badge {
  background: rgba(245, 158, 11, 0.12);
  color: #b45309;
  border-color: rgba(245, 158, 11, 0.28);
}
.dark .accent-amber .section-code-pill,
.dark .accent-amber .t-id-badge {
  color: #fbbf24;
}

.accent-indigo .section-code-pill,
.accent-indigo .t-id-badge {
  background: rgba(99, 102, 241, 0.12);
  color: #4f46e5;
  border-color: rgba(99, 102, 241, 0.28);
}
.dark .accent-indigo .section-code-pill,
.dark .accent-indigo .t-id-badge {
  color: #818cf8;
}

.accent-rose .section-code-pill,
.accent-rose .t-id-badge {
  background: rgba(244, 63, 94, 0.12);
  color: #be123c;
  border-color: rgba(244, 63, 94, 0.28);
}
.dark .accent-rose .section-code-pill,
.dark .accent-rose .t-id-badge {
  color: #fb7185;
}

.accent-violet .section-code-pill,
.accent-violet .t-id-badge {
  background: rgba(139, 92, 246, 0.12);
  color: #6d28d9;
  border-color: rgba(139, 92, 246, 0.28);
}
.dark .accent-violet .section-code-pill,
.dark .accent-violet .t-id-badge {
  color: #a78bfa;
}

/* Continue Listening Strip */
.thub-continue-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
  margin-bottom: 1.15rem;
  border-radius: 12px;
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.28);
}

.continue-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.continue-pill {
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 3px 8px;
  border-radius: 6px;
  background: #10b981;
  color: #052e16;
  white-space: nowrap;
}

.continue-info {
  font-size: 0.84rem;
  color: var(--vp-c-text-1);
}

.continue-meta {
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
}

.continue-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 700;
  background: #10b981;
  color: #052e16 !important;
  text-decoration: none !important;
  white-space: nowrap;
}

.continue-btn:hover {
  background: #34d399;
}

/* Card Listening Progress Bar */
.t-progress-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.t-progress-track {
  flex: 1;
  height: 4px;
  border-radius: 9999px;
  background: rgba(148, 163, 184, 0.2);
  overflow: hidden;
}

.t-progress-fill {
  height: 100%;
  border-radius: 9999px;
  background: linear-gradient(90deg, #10b981, #22d3ee);
}

.t-progress-label {
  font-size: 0.7rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  color: var(--vp-c-brand-1);
  font-weight: 600;
  white-space: nowrap;
}

@media (max-width: 640px) {
  .thub-grid {
    grid-template-columns: 1fr;
  }
  .thub-toolbar {
    position: static;
  }
}
</style>
