function escapeXml(raw) {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderGitArenaBadgeSvg({
  username = 'gitarena',
  lessonsDone = 0,
  totalLessons = 24,
  challengesSolved = 0,
  totalChallenges = 85,
  rankLabel = 'Rookie',
  theme = 'dark',
  notFound = false,
} = {}) {
  const isLight = theme === 'light';
  const safeTotalLessons = Math.max(1, Number(totalLessons) || 24);
  const safeTotalChallenges = Math.max(1, Number(totalChallenges) || 85);
  const safeLessons = Math.min(safeTotalLessons, Math.max(0, Number(lessonsDone) || 0));
  const safeChallenges = Math.min(safeTotalChallenges, Math.max(0, Number(challengesSolved) || 0));

  const lessonPct = Math.round((safeLessons / safeTotalLessons) * 100);
  const challengePct = Math.round((safeChallenges / safeTotalChallenges) * 100);
  const masteryPct = Math.round(((safeLessons / safeTotalLessons) * 0.5 + (safeChallenges / safeTotalChallenges) * 0.5) * 100);
  const isCertified = safeLessons >= safeTotalLessons;

  const cleanUser = escapeXml(String(username || 'gitarena').slice(0, 28));
  const cleanRank = escapeXml(String(rankLabel || 'Rookie').toUpperCase().slice(0, 20));
  const badgeText = isCertified ? 'CERTIFIED ✓' : `RANK: ${cleanRank}`;

  // Theme tokens
  const bg = isLight ? '#FFFDF8' : '#0D1117';
  const border = isLight ? '#111111' : '#30363D';
  const gridColor = isLight ? 'rgba(17,17,17,0.06)' : 'rgba(240,246,252,0.045)';
  const fg = isLight ? '#111111' : '#F0F6FC';
  const muted = isLight ? '#52525B' : '#8B949E';
  const trackBg = isLight ? '#ECE7DC' : '#21262D';
  const trackStroke = isLight ? '#111111' : '#30363D';
  const pillBg = isCertified ? '#22C55E' : '#FFD60A';
  const pillFg = isCertified ? '#FFFFFF' : '#111111';
  const ringTrack = isLight ? '#E6E0D3' : '#21262D';

  const barWidth = 278;
  const lessonBarFill = Math.max(safeLessons > 0 ? 8 : 0, Math.round((barWidth * lessonPct) / 100));
  const challengeBarFill = Math.max(
    safeChallenges > 0 ? 8 : 0,
    Math.round((barWidth * challengePct) / 100)
  );

  // Mastery donut ring geometry
  const radius = 38;
  const circumference = +(2 * Math.PI * radius).toFixed(2);
  const dashOffset = +(circumference * (1 - masteryPct / 100)).toFixed(2);

  const fontSans = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
  const fontMono = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace";

  if (notFound) {
    return `<svg width="500" height="195" viewBox="0 0 500 195" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GitArena Profile Not Found">
  <rect x="1" y="1" width="492" height="187" rx="10" fill="${bg}" stroke="${border}" stroke-width="2" />
  <rect x="24" y="24" width="28" height="28" rx="6" fill="#FF5A36" stroke="#111111" stroke-width="2" />
  <circle cx="34" cy="33" r="2.3" fill="#FFFFFF" />
  <circle cx="34" cy="43" r="2.3" fill="#FFFFFF" />
  <circle cx="43" cy="36" r="2.3" fill="#FFFFFF" />
  <path d="M34 35.3V40.7M34 39.5C38 39.5 43 38.4 43 37.5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" />
  <text x="62" y="44" fill="${fg}" font-family="${fontSans}" font-size="18" font-weight="800">GitArena</text>
  <text x="24" y="102" fill="${fg}" font-family="${fontSans}" font-size="16" font-weight="700">Profile @${cleanUser} not found</text>
  <text x="24" y="128" fill="${muted}" font-family="${fontMono}" font-size="12">Start learning at gitarena.kamaal.online</text>
</svg>`;
  }

  return `<svg width="500" height="195" viewBox="0 0 500 195" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GitArena stats for @${cleanUser}">
  <defs>
    <pattern id="ga-grid-${theme}" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="${gridColor}" stroke-width="1" />
    </pattern>
    <linearGradient id="ga-ring-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FF5A36" />
      <stop offset="100%" stop-color="#FFD60A" />
    </linearGradient>
    <clipPath id="ga-card-clip">
      <rect x="1" y="1" width="492" height="187" rx="10" />
    </clipPath>
  </defs>

  ${isLight ? '<rect x="6" y="6" width="492" height="187" rx="10" fill="#111111" />' : ''}

  <g clip-path="url(#ga-card-clip)">
    <rect x="1" y="1" width="492" height="187" rx="10" fill="${bg}" />
    <rect x="1" y="1" width="492" height="187" fill="url(#ga-grid-${theme})" />
    <rect x="1" y="1" width="492" height="5" fill="#FF5A36" />
  </g>
  <rect x="1" y="1" width="492" height="187" rx="10" fill="none" stroke="${border}" stroke-width="${isLight ? '2.5' : '1.5'}" />

  <!-- Top Header: Brand + Handle + Rank Pill -->
  <rect x="22" y="21" width="28" height="28" rx="6" fill="#FF5A36" stroke="#111111" stroke-width="1.8" />
  <circle cx="32" cy="30" r="2.3" fill="#FFFFFF" />
  <circle cx="32" cy="40" r="2.3" fill="#FFFFFF" />
  <circle cx="41" cy="33" r="2.3" fill="#FFFFFF" />
  <path d="M32 32.3V37.7M32 36.5C36 36.5 41 35.4 41 34.5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" />

  <text x="60" y="34" fill="${fg}" font-family="${fontSans}" font-size="16" font-weight="800" letter-spacing="-0.3">GitArena</text>
  <text x="60" y="49" fill="${muted}" font-family="${fontMono}" font-size="11.5" font-weight="600">@${cleanUser}</text>

  <!-- Rank / Certified Pill -->
  <rect x="336" y="21" width="136" height="26" rx="13" fill="${pillBg}" stroke="#111111" stroke-width="1.6" />
  <text x="404" y="38" text-anchor="middle" fill="${pillFg}" font-family="${fontMono}" font-size="10.5" font-weight="800">${badgeText}</text>

  <!-- Divider -->
  <line x1="22" y1="62" x2="472" y2="62" stroke="${border}" stroke-opacity="${isLight ? '0.18' : '0.6'}" stroke-width="1" />

  <!-- Left Column: Lessons Progress -->
  <text x="22" y="84" fill="${muted}" font-family="${fontMono}" font-size="10.5" font-weight="700">LESSONS COMPLETED</text>
  <text x="300" y="84" text-anchor="end" fill="${fg}" font-family="${fontMono}" font-size="12" font-weight="800">${safeLessons}/${safeTotalLessons} (${lessonPct}%)</text>
  <rect x="22" y="92" width="${barWidth}" height="10" rx="5" fill="${trackBg}" stroke="${trackStroke}" stroke-width="1.2" />
  ${lessonBarFill > 0 ? `<rect x="22" y="92" width="${lessonBarFill}" height="10" rx="5" fill="#22C55E" />` : ''}

  <!-- Left Column: GitLabs Challenges Progress -->
  <text x="22" y="126" fill="${muted}" font-family="${fontMono}" font-size="10.5" font-weight="700">GITLABS CHALLENGES</text>
  <text x="300" y="126" text-anchor="end" fill="${fg}" font-family="${fontMono}" font-size="12" font-weight="800">${safeChallenges}/${safeTotalChallenges} (${challengePct}%)</text>
  <rect x="22" y="134" width="${barWidth}" height="10" rx="5" fill="${trackBg}" stroke="${trackStroke}" stroke-width="1.2" />
  ${challengeBarFill > 0 ? `<rect x="22" y="134" width="${challengeBarFill}" height="10" rx="5" fill="#FF5A36" />` : ''}

  <!-- Footer -->
  <text x="22" y="171" fill="${muted}" font-family="${fontMono}" font-size="10">gitarena.kamaal.online · Interactive Git &amp; GitHub</text>

  <!-- Right Column: Overall Mastery Ring -->
  <g transform="translate(404, 122)">
    <circle cx="0" cy="0" r="${radius}" fill="none" stroke="${ringTrack}" stroke-width="9" />
    <circle
      cx="0"
      cy="0"
      r="${radius}"
      fill="none"
      stroke="url(#ga-ring-grad)"
      stroke-width="9"
      stroke-linecap="round"
      stroke-dasharray="${circumference}"
      stroke-dashoffset="${dashOffset}"
      transform="rotate(-90)"
    />
    <text x="0" y="2" text-anchor="middle" fill="${fg}" font-family="${fontMono}" font-size="18" font-weight="800">${masteryPct}%</text>
    <text x="0" y="17" text-anchor="middle" fill="${muted}" font-family="${fontMono}" font-size="8.5" font-weight="700" letter-spacing="0.8">MASTERY</text>
  </g>
</svg>`;
}
