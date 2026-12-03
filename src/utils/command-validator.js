/**
 * Intelligent Git Command Validator (Educational Simulation — Never Executes Commands)
 */

function normalizeSpaces(str) {
  return String(str || '')
    .trim()
    .replace(/\s+/g, ' ');
}

function tokenize(cmd) {
  const tokens = [];
  const regex = /"([^"]*)"|'([^']*)'|(\S+)/g;
  let match;
  while ((match = regex.exec(cmd)) !== null) {
    if (match[1] !== undefined) tokens.push(`"${match[1]}"`);
    else if (match[2] !== undefined) tokens.push(`"${match[2]}"`);
    else tokens.push(match[3]);
  }
  return tokens;
}

function isPathToken(token, pathKeywords = []) {
  if (!token) return false;
  if (token.includes('/') || token.includes('.')) {
    if (token.startsWith('-')) return false;
    return true;
  }
  return pathKeywords.some((p) => p.toLowerCase() === token.toLowerCase());
}

function tokensMatch(userTokens, targetTokens, caseInsensitivePaths = true, pathKeywords = []) {
  if (userTokens.length !== targetTokens.length) return { exact: false, caseIssue: false };

  let caseIssue = false;
  for (let i = 0; i < targetTokens.length; i++) {
    const u = userTokens[i];
    const t = targetTokens[i];

    if (u === t) continue;

    // Allow quoted message variations if target is a quoted commit/stash message
    if (t.startsWith('"') && t.endsWith('"') && u.startsWith('"') && u.endsWith('"')) {
      if (u.length > 2) continue;
    }

    if (u.toLowerCase() === t.toLowerCase()) {
      if (caseInsensitivePaths && isPathToken(t, pathKeywords)) {
        continue;
      }
      caseIssue = true;
      continue;
    }

    return { exact: false, caseIssue: false };
  }

  return { exact: !caseIssue, caseIssue };
}

export function validateCommandAnswer(rawInput, question) {
  const cleaned = normalizeSpaces(rawInput);

  if (!cleaned) {
    return {
      isCorrect: false,
      message: 'اكتب الأمر الأول عشان نقدر نراجعه!',
      detail: 'الخانات فاضية حالياً — جرب تكتب الأمر أو استخدم الـ Hint لو محتاج مساعدة.',
    };
  }

  const userTokens = tokenize(cleaned);
  const acceptedList = question.acceptedAnswers || [];
  const pathKeywords = question.pathKeywords || [];
  const caseInsensitivePaths = question.caseInsensitivePaths !== false;

  // 1. Check exact / valid alternative matches
  let detectedCaseMismatch = null;
  for (const target of acceptedList) {
    const targetTokens = tokenize(normalizeSpaces(target));
    const result = tokensMatch(userTokens, targetTokens, caseInsensitivePaths, pathKeywords);
    if (result.exact) {
      return {
        isCorrect: true,
        message: 'ممتاز! إجابة صحيحة.',
        detail: question.explanationAr,
      };
    }
    if (result.caseIssue && !detectedCaseMismatch) {
      detectedCaseMismatch = target;
    }
  }

  // 2. Friendly case-sensitivity correction
  if (detectedCaseMismatch) {
    return {
      isCorrect: false,
      message: 'قربت جداً، راجع حالة الحروف وجرب تاني.',
      detail: `الأوامر والـ flags في Git حساسة لحالة الحروف (case-sensitive). اتأكد إنك كاتبها بحروفها الصح زي: ${detectedCaseMismatch}`,
    };
  }

  // 3. Check structured common mistakes
  if (Array.isArray(question.commonMistakes)) {
    const lowerCleaned = cleaned.toLowerCase();
    for (const mistake of question.commonMistakes) {
      if (mistake.pattern) {
        const regex = new RegExp(mistake.pattern, 'i');
        if (regex.test(lowerCleaned)) {
          return {
            isCorrect: false,
            message: 'غلطة بسيطة، تعالى نفهم السبب.',
            detail: mistake.feedbackAr,
          };
        }
      }
    }
  }

  // 4. Missing 'git ' prefix check (only say "قربت جداً" if adding "git " actually matches!)
  if (!cleaned.toLowerCase().startsWith('git ') && !cleaned.toLowerCase().startsWith('ssh')) {
    const withGitTokens = tokenize(normalizeSpaces(`git ${cleaned}`));
    const isActuallyClose = acceptedList.some(
      (target) => tokensMatch(withGitTokens, tokenize(normalizeSpaces(target)), caseInsensitivePaths, pathKeywords).exact
    );
    if (isActuallyClose) {
      return {
        isCorrect: false,
        message: 'قربت جداً! ناقص كلمة git في بداية الأمر.',
        detail: 'أوامر Git في الـ Terminal لازم تبدأ بكلمة git الأول.',
      };
    }
    return {
      isCorrect: false,
      message: 'الإجابة غير صحيحة، راجع المطلوب وجرب تاني.',
      detail: 'أوامر Git في الـ Terminal لازم تبدأ بكلمة git — افتح التلميح أو الدرس لو محتاج تراجع.',
    };
  }

  // 5. Generic wrong-attempt fallback (never mislead with "قربت جداً" or leak answer)
  return {
    isCorrect: false,
    message: 'الإجابة غير صحيحة، راجع المطلوب وجرب تاني.',
    detail: 'راجع المطلوب في الخطوة أو افتح الدرس المرتبط لو حابب تراجع الأمر.',
  };
}
