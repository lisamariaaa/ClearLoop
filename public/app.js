const DEPARTMENTS = ['Design & Produkt', 'Einkauf & Produktion', 'E-Commerce & Marketing', 'Retail', 'People & Culture', 'Operations & Finanzen', 'Geschäftsführung'];
const COPY = {
  de: {
    workspace:'WORKSPACE',navFeed:'Für dich',navApprovals:'Freigaben',navSaved:'Merkliste',yourDepartment:'DEIN BEREICH',principlesTitle:'Veränderung braucht Kontext.',principlesText:'Teile Gründe, Auswirkungen und offene Fragen. Gemeinsam wird aus Information Orientierung.',rulesLink:'Unsere Gesprächsregeln',demoMode:'Demo-Modus · Beispieldaten',breadcrumb:'Veränderungen',profile:'Demo-Profil',welcomeLead:'Was sich verändert — und was es für dich bedeutet.',newChange:'Änderung teilen',morningBrief:'DEIN MORGEN-ÜBERBLICK',updatedToday:'HEUTE AKTUALISIERT',viewUpdates:'Änderungen ansehen',digestOn:'Wochenüberblick aktiv',digestOff:'Wochenüberblick pausiert',urgentLabel:'DRINGEND · BITTE HEUTE LESEN',curatedFor:'KURATIERT FÜR DEINE ROLLE',feedHeading:'Wichtig für dich',filters:'Filter',filterAll:'Alle Änderungen',filterUrgent:'Dringend',filterCoCreate:'Mitgestaltung',allCategories:'Alle Kategorien',noChanges:'Hier ist gerade alles ruhig.',noChangesText:'Wenn es neue, relevante Veränderungen gibt, findest du sie hier.',pulse:'STIMMUNGSBILD',pulseTitle:'Veränderung ist ein Gespräch.',pulseText:'Ein Emoji reicht, um zu zeigen, was bei dir ankommt.',openToShape:'OFFEN ZUR MITGESTALTUNG',seeAll:'Alle ansehen',community:'GEMEINSAM KLARER',communityTitle:'Wissen wächst, wenn wir es teilen.',communityText:'Eine Quelle, eine Erfahrung oder eine gute Frage kann den Unterschied machen.',shareAChange:'Eine Änderung teilen',readChange:'Änderung verstehen',morningTitle:'Ein kleiner Überblick, bevor der Tag beginnt.',morningDescription:'{count} neue Veränderungen. {relevant} betreffen direkt deinen Bereich.',loading:'Einen Moment …',emptyShort:'Alles gelesen',changes:'Änderungen',normal:'Geplant',soon:'Bald',urgent:'Dringend',coCreate:'Mitgestaltung',feedback:'Feedback erwünscht',noParticipation:'Keine Beteiligung geplant',allCompany:'Alle Mitarbeitenden',departments:'Betroffene Bereiche',pending:'Zur Freigabe',published:'Veröffentlicht',changesRequested:'Überarbeitung erbeten',createdBy:'EINGEREICHT VON',approvedBy:'FREIGEGEBEN VON',reason:'WARUM ÄNDERT SICH DAS?',rationale:'BEGRÜNDUNG',impact:'WAS BEDEUTET DAS FÜR DICH?',summary:'KURZFASSUNG · BEISPIELTEXT',source:'Quelle',comments:'Austausch',addComment:'Schreibe einen konstruktiven Kommentar …',send:'Senden',faq:'Fragen & Antworten',askQuestion:'Frage oder Antwort hinzufügen …',addFaq:'Eintragen',meeting:'Erklärungstermin anfragen',meetingPlaceholder:'Was sollte gemeinsam geklärt werden?',requestMeeting:'Anfrage senden',meetingNote:'Dies ist eine Anfrage, keine Kalenderbuchung.',saved:'Merkliste',save:'Merken',unsave:'Gemerkt',audience:'Sichtbar für',review:'Freigabe',approve:'Freigeben',requestChanges:'Überarbeitung erbitten',reviewNote:'Was sollte noch geklärt werden?',reviewed:'Änderung freigegeben.',requestedChanges:'Überarbeitung angefragt.',submitted:'Zur Prüfung eingereicht.',submissionHint:'Deine Änderung wird erst nach einer Freigabe veröffentlicht.',newTitle:'Eine Veränderung transparent machen',formIntro:'Erkläre, was sich ändert, warum und was es für betroffene Menschen bedeutet.',title:'Überschrift',category:'Kategorie',urgency:'Dringlichkeit',participation:'Mitgestaltung',audienceField:'Sichtbarkeit',sourceField:'Quelle / Referenz',departmentsField:'Betroffene Bereiche',reasonField:'Grund der Änderung',rationaleField:'Warum diese Entscheidung?',impactField:'Auswirkungen für Mitarbeitende',deContent:'Deutsch (optional)',enContent:'English (optional)',formTitleDe:'Titel auf Deutsch',formTitleEn:'Title in English',reasonPlaceholder:'Welche Situation oder welches Problem macht die Änderung nötig?',rationalePlaceholder:'Welche Überlegung oder welches Ziel steckt dahinter?',impactPlaceholder:'Was ändert sich konkret im Arbeitsalltag? Was ist noch offen?',sourcePlaceholder:'z. B. Protokoll, Dokument oder Linktitel',submitForReview:'Zur Prüfung einreichen',cancel:'Abbrechen',requiredHint:'Fülle die Pflichtfelder in mindestens einer Sprache aus. Weitere Übersetzungen sind optional.',onlyOriginal:'Originalsprache · keine Übersetzung vorhanden',settingsSaved:'Einstellung gespeichert.',digestPaused:'Wochenüberblick pausiert.',digestEnabled:'Wochenüberblick aktiviert.',nothingSaved:'Noch keine gemerkten Änderungen.',approvalTitle:'Offene Freigaben',approvalEmpty:'Keine Beiträge warten auf Freigabe.',rulesTitle:'Gesprächsregeln',rulesIntro:'Transparenz braucht einen respektvollen Raum.',rule1:'Kritisiere die Idee oder den Prozess, nicht die Person.',rule2:'Nenne Quellen und kennzeichne Vermutungen als solche.',rule3:'Frage nach, bevor du Absichten unterstellst.',rule4:'Erkläre Auswirkungen und offene Punkte so konkret wie möglich.',rule5:'Halte sensible Informationen aus öffentlichen Beiträgen heraus.',rule6:'Unterschiedliche Perspektiven sind willkommen; respektvoller Ton ist verbindlich.',faqEmpty:'Noch keine Einträge. Stelle eine Frage oder ergänze eine Antwort.',meetingSent:'Erklärungsanfrage wurde eingetragen.',error:'Das hat gerade nicht funktioniert. Bitte versuche es erneut.',fillRequired:'Bitte ergänze alle Pflichtfelder.',chooseDepartment:'Wähle mindestens einen Bereich.',profileHint:'Demo-Rolle wechseln',roleEmployee:'Mitarbeitende',roleApprover:'Freigabeverantwortliche',roleAdmin:'Geschäftsführung / Admin',selectedAreas:'Ausgewählte Bereiche',allOption:'Unternehmensweit',areasOption:'Ausgewählte Bereiche',categoryProcess:'Prozess',categoryCollaboration:'Zusammenarbeit',categoryProduct:'Produkt',categoryPeople:'People & Culture',reviewing:'Wird geprüft',author:'Beitrag von',today:'HEUTE',yesterday:'GESTERN',askedBy:'Frage von',meetingRequests:'Erklärungstermin-Anfragen',noMeetingRequests:'Noch keine Anfragen.',reviewRequested:'Überarbeitung erbeten',filterCount:'aktiv',items:'Beiträge',language:'Sprache'
  },
  en: {
    workspace:'WORKSPACE',navFeed:'For you',navApprovals:'Approvals',navSaved:'Saved',yourDepartment:'YOUR TEAM',principlesTitle:'Change needs context.',principlesText:'Share reasons, impact and open questions. Together, information becomes orientation.',rulesLink:'Our conversation guidelines',demoMode:'Demo mode · sample data',breadcrumb:'Changes',profile:'Demo profile',welcomeLead:'What is changing — and what it means for you.',newChange:'Share a change',morningBrief:'YOUR MORNING BRIEF',updatedToday:'UPDATED TODAY',viewUpdates:'View changes',digestOn:'Weekly brief on',digestOff:'Weekly brief paused',urgentLabel:'URGENT · PLEASE READ TODAY',curatedFor:'CURATED FOR YOUR ROLE',feedHeading:'What matters to you',filters:'Filters',filterAll:'All changes',filterUrgent:'Urgent',filterCoCreate:'Shape together',allCategories:'All categories',noChanges:'It is quiet here for now.',noChangesText:'New changes relevant to you will show up here.',pulse:'TEAM PULSE',pulseTitle:'Change is a conversation.',pulseText:'A quick reaction shows how a change lands with you.',openToShape:'OPEN TO CO-CREATION',seeAll:'See all',community:'CLEARER, TOGETHER',communityTitle:'Knowledge grows when we share it.',communityText:'A source, an experience or a good question can make a difference.',shareAChange:'Share a change',readChange:'Understand the change',morningTitle:'A short brief before the day begins.',morningDescription:'{count} new changes. {relevant} directly affect your area.',loading:'One moment …',emptyShort:'All caught up',changes:'changes',normal:'Planned',soon:'Coming soon',urgent:'Urgent',coCreate:'Co-creation',feedback:'Feedback welcome',noParticipation:'No input planned',allCompany:'Everyone',departments:'Affected teams',pending:'Needs review',published:'Published',changesRequested:'Changes requested',createdBy:'SUBMITTED BY',approvedBy:'APPROVED BY',reason:'WHY IS THIS CHANGING?',rationale:'THE REASONING',impact:'WHAT DOES THIS MEAN FOR YOU?',summary:'SHORT VERSION · SAMPLE TEXT',source:'Source',comments:'Conversation',addComment:'Write a constructive comment …',send:'Send',faq:'Questions & answers',askQuestion:'Add a question or answer …',addFaq:'Add',meeting:'Request an explanation session',meetingPlaceholder:'What should the group clarify together?',requestMeeting:'Send request',meetingNote:'This is a request, not a calendar booking.',saved:'Saved changes',save:'Save',unsave:'Saved',audience:'Visible to',review:'Approval',approve:'Approve',requestChanges:'Request changes',reviewNote:'What still needs clarification?',reviewed:'Change approved.',requestedChanges:'Changes requested.',submitted:'Sent for review.',submissionHint:'Your change will be published after approval.',newTitle:'Make a change transparent',formIntro:'Explain what is changing, why, and what it means for the people affected.',title:'Headline',category:'Category',urgency:'Urgency',participation:'Participation',audienceField:'Visibility',sourceField:'Source / reference',departmentsField:'Affected teams',reasonField:'Reason for the change',rationaleField:'Why this decision?',impactField:'Impact on employees',deContent:'Deutsch (optional)',enContent:'English (optional)',formTitleDe:'Titel auf Deutsch',formTitleEn:'Title in English',reasonPlaceholder:'What situation or problem makes this change necessary?',rationalePlaceholder:'What thinking or goal is behind the decision?',impactPlaceholder:'What changes in day-to-day work? What is still open?',sourcePlaceholder:'e.g. meeting notes, document or link title',submitForReview:'Submit for review',cancel:'Cancel',requiredHint:'Fill the required fields in at least one language. Additional translations are optional.',onlyOriginal:'Original language · no translation available',settingsSaved:'Preference saved.',digestPaused:'Weekly brief paused.',digestEnabled:'Weekly brief enabled.',nothingSaved:'No saved changes yet.',approvalTitle:'Pending approvals',approvalEmpty:'No changes are waiting for approval.',rulesTitle:'Conversation guidelines',rulesIntro:'Transparency needs a respectful space.',rule1:'Challenge the idea or process, not the person.',rule2:'Share sources and label assumptions as assumptions.',rule3:'Ask before assuming intent.',rule4:'Explain impact and open points as concretely as possible.',rule5:'Keep sensitive information out of public posts.',rule6:'Different perspectives are welcome; respectful language is required.',faqEmpty:'No entries yet. Ask a question or add an answer.',meetingSent:'Explanation request recorded.',error:'That did not work. Please try again.',fillRequired:'Please complete all required fields.',chooseDepartment:'Choose at least one affected team.',profileHint:'Switch demo role',selectedAreas:'Selected teams',allOption:'Company-wide',areasOption:'Selected teams',categoryProcess:'Process',categoryCollaboration:'Collaboration',categoryProduct:'Product',categoryPeople:'People & Culture',reviewing:'Under review',author:'Submitted by',today:'TODAY',yesterday:'YESTERDAY',askedBy:'Question from',meetingRequests:'Explanation session requests',noMeetingRequests:'No requests yet.',reviewRequested:'Changes requested',filterCount:'active',items:'changes',language:'Language'
  }
};
COPY.de.faqAnswerPlaceholder = 'Antwort (optional)';
COPY.en.faqAnswerPlaceholder = 'Answer (optional)';

const $ = selector => document.querySelector(selector);
const state = { user: null, users: [], posts: [], pending: [], view: 'feed', filter: 'all', category: 'all', saved: new Set(), selectedPost: null, language: 'de' };
let toastTimer;
function t(key, vars = {}) { return Object.entries(vars).reduce((s, [k, v]) => s.replaceAll(`{${k}}`, String(v)), COPY[state.language]?.[key] || COPY.de[key] || key); }
function esc(value = '') { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function localeValue(value) { if (!value) return ''; return value[state.language] || value.de || value.en || ''; }
function isMissingTranslation(value) { return Boolean(value && !value[state.language] && (value.de || value.en)); }
function currentProfile() { return state.users.find(user => user.id === state.user?.id) || state.user; }
function api(path, options = {}) {
  return fetch(path, { ...options, headers: { 'content-type': 'application/json', 'x-demo-user': state.user?.id || 'lena', ...(options.headers || {}) } }).then(async response => {
    const data = await response.json(); if (!response.ok) throw new Error(data.error || t('error')); return data;
  });
}
function notify(message) { const el = $('#toast'); el.textContent = message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600); }
function roleLabel(role) { return role === 'admin' ? t('roleAdmin') : role === 'approver' ? t('roleApprover') : t('roleEmployee'); }
function categoryLabel(category) { const key = ({'Prozess':'categoryProcess','Zusammenarbeit':'categoryCollaboration','Produkt':'categoryProduct','People & Culture':'categoryPeople'})[category]; return key ? t(key) : category; }
function dateLabel(date) { const d = new Date(date); const now = new Date('2026-12-12T12:00:00'); if (d.toDateString() === now.toDateString()) return t('today'); const y = new Date(now); y.setDate(now.getDate() - 1); if (d.toDateString() === y.toDateString()) return t('yesterday'); return new Intl.DateTimeFormat(state.language === 'de' ? 'de-DE' : 'en-GB', { day: 'numeric', month: 'short' }).format(d).toUpperCase(); }
function byId(id) { return state.users.find(user => user.id === id); }
function titleFor(post) { return localeValue(post.title) || (state.language === 'de' ? 'Änderung' : 'Change'); }
function initials(user) { return (user?.name || '?').split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase(); }
function applyLanguage() {
  document.documentElement.lang = state.language;
  document.querySelectorAll('[data-i18n]').forEach(node => { const key = node.dataset.i18n; if (COPY[state.language][key]) node.textContent = COPY[state.language][key]; });
  const categorySelect = $('#category-select');
  if (categorySelect) {
    const selectedCategory = categorySelect.value;
    categorySelect.innerHTML = `<option value="all">${esc(t('allCategories'))}</option>${['Prozess','Zusammenarbeit','Produkt','People & Culture'].map(category => `<option value="${esc(category)}">${esc(categoryLabel(category))}</option>`).join('')}`;
    categorySelect.value = selectedCategory;
  }
  $('#language-toggle').textContent = state.language === 'de' ? 'EN' : 'DE';
  if (state.user) render();
}
function populateProfiles() {
  const select = $('#profile-select');
  select.innerHTML = state.users.map(user => `<option value="${esc(user.id)}">${esc(user.name)} · ${esc(roleLabel(user.role))}</option>`).join('');
  select.value = state.user.id;
  $('#profile-avatar').textContent = initials(state.user);
  $('#department-name').textContent = state.user.department;
}
function render() {
  if (!state.user) return;
  populateProfiles();
  const savedIds = new Set(JSON.parse(localStorage.getItem(`saved:${state.user.id}`) || '[]'));
  state.saved = savedIds;
  $('#welcome-title').innerHTML = `${state.language === 'de' ? 'Guten Morgen' : 'Good morning'}, ${esc(state.user.name.split(' ')[0])}<span class="greeting-spark">✳</span>`;
  $('#breadcrumb-view').textContent = state.view === 'approvals' ? t('navApprovals') : state.view === 'saved' ? t('navSaved') : t('navFeed');
  $('#feed-heading-title').textContent = state.view === 'saved' ? t('saved') : state.view === 'approvals' ? t('approvalTitle') : t('feedHeading');
  $('#department-name').textContent = state.user.department;
  $('#today-label').textContent = new Intl.DateTimeFormat(state.language === 'de' ? 'de-DE' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()).toLocaleUpperCase(state.language === 'de' ? 'de-DE' : 'en-GB');
  $('#approval-nav').classList.toggle('hidden', !['approver', 'admin'].includes(state.user.role));
  $('#approval-count').textContent = state.pending.length;
  $('#approval-count').classList.toggle('hidden', !state.pending.length);
  const currentPosts = state.posts;
  const urgent = currentPosts.find(post => post.urgency === 'urgent' && post.status === 'published');
  $('#urgent-banner').classList.toggle('hidden', !urgent);
  if (urgent) { $('#urgent-title').textContent = titleFor(urgent); $('#urgent-copy').textContent = localeValue(urgent.summary); $('#urgent-open').dataset.postId = urgent.id; }
  const relevantCount = currentPosts.filter(post => post.status === 'published').length;
  $('#morning-description').textContent = t('morningDescription', { count: relevantCount, relevant: currentPosts.filter(post => post.audience !== 'all').length });
  const digestOn = Boolean(state.user.digest);
  $('#digest-toggle').textContent = digestOn ? t('digestOn') : t('digestOff');
  $('#digest-toggle').classList.toggle('paused', !digestOn);
  const rolePosts = currentPosts.filter(post => post.status === 'published');
  $('#feed-count').textContent = rolePosts.length;
  const approvals = $('#approval-nav'); approvals?.classList.toggle('active', state.view === 'approvals');
  document.querySelectorAll('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.view === state.view));
  let visible = state.view === 'approvals' ? state.pending : state.view === 'saved' ? currentPosts.filter(post => savedIds.has(post.id)) : rolePosts;
  if (state.view !== 'approvals') {
    if (state.filter === 'urgent') visible = visible.filter(post => post.urgency === 'urgent');
    if (state.filter === 'co-create') visible = visible.filter(post => post.participation === 'co-create');
    if (state.category !== 'all') visible = visible.filter(post => post.category === state.category);
  }
  const list = $('#change-list'); list.replaceChildren();
  visible.forEach(post => list.append(renderCard(post)));
  $('#empty-state').classList.toggle('hidden', visible.length > 0);
  if (!visible.length && state.view === 'approvals') $('#empty-state h3').textContent = t('approvalEmpty');
  else if (!visible.length && state.view === 'saved') $('#empty-state h3').textContent = t('nothingSaved');
  else $('#empty-state h3').textContent = t('noChanges');
  $('#empty-state p').textContent = state.view === 'approvals' || state.view === 'saved' ? '' : t('noChangesText');
  const coCreate = rolePosts.filter(post => post.participation === 'co-create').slice(0, 2);
  $('#co-create-list').innerHTML = coCreate.length ? coCreate.map(post => `<div class="co-create-item" data-post-id="${esc(post.id)}"><span>${esc(categoryLabel(post.category).toUpperCase())} · ${esc(dateLabel(post.createdAt))}</span><b>${esc(titleFor(post))}</b><small>${esc(post.departments?.length ? post.departments.join(' · ') : t('allCompany'))}</small></div>`).join('') : `<p>${esc(t('noChangesText'))}</p>`;
  document.querySelectorAll('.co-create-item').forEach(item => item.addEventListener('click', () => openPost(item.dataset.postId)));
  const reactions = rolePosts.reduce((all, post) => { for (const [emoji, ids] of Object.entries(post.reactions || {})) all[emoji] += ids.length; return all; }, { '✨': 0, '👀': 0, '🙋': 0 });
  $('#pulse-sparkles').textContent = reactions['✨']; $('#pulse-eyes').textContent = reactions['👀']; $('#pulse-questions').textContent = reactions['🙋'];
}
function renderCard(post) {
  const template = $('#change-card-template').content.cloneNode(true);
  const card = template.querySelector('.change-card'); card.dataset.postId = post.id;
  const cat = card.querySelector('.category-tag'); cat.textContent = `✳ ${categoryLabel(post.category)}`;
  const urgency = card.querySelector('.urgency-tag'); urgency.textContent = t(post.urgency); urgency.classList.toggle('urgent', post.urgency === 'urgent'); urgency.classList.toggle('soon', post.urgency === 'soon');
  card.querySelector('.card-eyebrow').textContent = `${dateLabel(post.publishedAt || post.createdAt)} · ${post.audience === 'all' ? t('allCompany') : (post.departments || []).join(' · ')}`;
  card.querySelector('.card-title').textContent = titleFor(post);
  card.querySelector('.card-summary').textContent = localeValue(post.summary) || localeValue(post.reason);
  const missing = isMissingTranslation(post.title) || isMissingTranslation(post.summary);
  if (missing) { const badge = document.createElement('span'); badge.className = 'translation-note'; badge.textContent = t('onlyOriginal'); card.querySelector('.card-summary').after(badge); }
  const impact = card.querySelector('.card-impact'); impact.innerHTML = `<b>${esc(t('impact').replaceAll('?', ''))}</b><span>${esc(localeValue(post.impact))}</span>`;
  const author = byId(post.authorId); card.querySelector('.avatar-stack').innerHTML = `<span class="mini-avatar" title="${esc(author?.name || '')}">${esc(initials(author))}</span>`;
  card.querySelector('.comment-count').textContent = `◌ ${post.comments?.length || 0} ${t('comments').toLocaleLowerCase()}`;
  const saveButton = card.querySelector('.save-button'); saveButton.classList.toggle('saved', state.saved.has(post.id)); saveButton.textContent = state.saved.has(post.id) ? '♥' : '♧';
  saveButton.addEventListener('click', event => { event.stopPropagation(); toggleSaved(post.id); });
  card.addEventListener('click', () => openPost(post.id));
  return template;
}
function toggleSaved(id) {
  if (state.saved.has(id)) state.saved.delete(id); else state.saved.add(id);
  localStorage.setItem(`saved:${state.user.id}`, JSON.stringify([...state.saved])); render();
}
function openModal(html) { $('#modal-content').innerHTML = html; $('#modal-backdrop').classList.remove('hidden'); $('#modal').scrollTop = 0; $('#modal-close').focus(); }
function closeModal() { $('#modal-backdrop').classList.add('hidden'); $('#modal-content').replaceChildren(); }
function openPost(id) {
  const post = [...state.posts, ...state.pending].find(item => item.id === id);
  if (!post) return;
  state.selectedPost = post;
  const author = byId(post.authorId), reviewer = byId(post.reviewerId), title = titleFor(post);
  const comments = (post.comments || []).map(comment => `<div class="comment"><b>${esc(byId(comment.userId)?.name || t('author'))}</b><p>${esc(comment.text)}</p></div>`).join('');
  const faq = (post.faq || []).map(entry => `<div class="faq-entry"><b>${esc(entry.question)}</b>${entry.answer ? `<p>${esc(entry.answer)}</p>` : `<p>${esc(t('askedBy'))} ${esc(byId(entry.authorId)?.name || '')}</p>`}</div>`).join('') || `<p class="meeting-note">${esc(t('faqEmpty'))}</p>`;
  const reactions = ['✨', '👀', '🙋'].map(emoji => { const ids = post.reactions?.[emoji] || []; return `<button class="reaction-button ${ids.includes(state.user.id) ? 'active' : ''}" data-react="${emoji}">${emoji} ${ids.length}</button>`; }).join('');
  const pendingActions = post.status === 'pending' && ['approver', 'admin'].includes(state.user.role) ? `<div class="detail-section"><h3>${esc(t('review'))}</h3><div class="review-actions"><button class="primary-button" id="approve-post">✓ ${esc(t('approve'))}</button><button class="secondary-button" id="request-changes">↻ ${esc(t('requestChanges'))}</button></div><div class="field hidden" id="review-note-wrap"><label>${esc(t('reviewNote'))}</label><input id="review-note" maxlength="500" /><button class="small-button" id="send-changes-request">${esc(t('requestChanges'))}</button></div></div>` : post.reviewNote ? `<p class="review-note">${esc(t('reviewRequested'))}: ${esc(post.reviewNote)}</p>` : '';
  const meetingRequests = post.meetingRequests?.length ? post.meetingRequests.map(item => `<div class="faq-entry"><b>${esc(byId(item.userId)?.name || '')}</b><p>${esc(item.note || t('meeting'))}</p></div>`).join('') : `<p class="meeting-note">${esc(t('noMeetingRequests'))}</p>`;
  const contentMissing = ['title', 'reason', 'rationale', 'impact', 'summary'].some(key => isMissingTranslation(post[key]));
  openModal(`<div class="eyebrow">${esc(categoryLabel(post.category).toUpperCase())} · ${esc(t(post.urgency).toUpperCase())} · ${esc(t(post.status))}</div><h2 id="modal-title">${esc(title)}</h2><p class="modal-lead">${esc(localeValue(post.summary) || localeValue(post.reason))}</p>${contentMissing ? `<div class="translation-note">${esc(t('onlyOriginal'))}</div>` : ''}<div class="summary-box"><div class="eyebrow">${esc(t('summary'))}</div><p>${esc(localeValue(post.summary) || localeValue(post.reason))}</p></div><div class="detail-grid"><div class="detail-box"><h4>${esc(t('reason'))}</h4><p>${esc(localeValue(post.reason))}</p></div><div class="detail-box"><h4>${esc(t('rationale'))}</h4><p>${esc(localeValue(post.rationale))}</p></div><div class="detail-box detail-impact"><h4>${esc(t('impact'))}</h4><p>${esc(localeValue(post.impact))}</p></div><div class="detail-box"><h4>${esc(t('audience'))}</h4><p>${esc(post.audience === 'all' ? t('allCompany') : (post.departments || []).join(', '))}</p><p class="tiny-badge">${esc(post.participation === 'co-create' ? t('coCreate') : post.participation === 'feedback' ? t('feedback') : t('noParticipation'))}</p></div></div><div class="detail-source">${esc(t('source'))}: ${post.source ? `<span class="source-link">${esc(post.source)}</span>` : '—'} · ${esc(t('createdBy'))}: ${esc(author?.name || '')}${reviewer ? ` · ${esc(t('approvedBy'))}: ${esc(reviewer.name)}` : ''}</div>${pendingActions}<div class="detail-actions">${reactions}</div><section class="detail-section"><h3>${esc(t('comments'))} · ${post.comments?.length || 0}</h3><div class="comment-list">${comments || `<p class="meeting-note">${esc(t('noChangesText'))}</p>`}</div><form class="inline-form" id="comment-form"><input name="text" maxlength="1000" placeholder="${esc(t('addComment'))}" required /><button class="small-button">${esc(t('send'))}</button></form></section><section class="detail-section"><h3>${esc(t('faq'))}</h3><div>${faq}</div><form class="inline-form" id="faq-form"><input name="question" maxlength="500" placeholder="${esc(t('askQuestion'))}" required /><input name="answer" maxlength="1000" placeholder="${esc(t('faqAnswerPlaceholder'))}" /><button class="small-button">${esc(t('addFaq'))}</button></form></section><section class="detail-section"><h3>${esc(t('meeting'))}</h3><form class="meeting-row" id="meeting-form"><input name="note" maxlength="500" placeholder="${esc(t('meetingPlaceholder'))}" /><button class="small-button">${esc(t('requestMeeting'))}</button></form><p class="meeting-note">${esc(t('meetingNote'))}</p><div>${meetingRequests}</div></section>`);
  $('#comment-form').addEventListener('submit', event => submitComment(event, id));
  $('#faq-form').addEventListener('submit', event => submitFaq(event, id));
  $('#meeting-form').addEventListener('submit', event => submitMeeting(event, id));
  document.querySelectorAll('[data-react]').forEach(button => button.addEventListener('click', () => react(id, button.dataset.react)));
  $('#approve-post')?.addEventListener('click', () => reviewPost(id, 'approve'));
  $('#request-changes')?.addEventListener('click', () => { $('#review-note-wrap').classList.remove('hidden'); $('#review-note').focus(); });
  $('#send-changes-request')?.addEventListener('click', () => reviewPost(id, 'request-changes', $('#review-note').value));
  $('#review-note')?.addEventListener('keydown', event => { if (event.key === 'Enter') reviewPost(id, 'request-changes', event.target.value); });
}
async function submitComment(event, id) { event.preventDefault(); const text = new FormData(event.currentTarget).get('text'); try { await api(`/api/posts/${id}/comments`, { method: 'POST', body: JSON.stringify({ text }) }); await refresh(); openPost(id); } catch { notify(t('error')); } }
async function submitFaq(event, id) { event.preventDefault(); const values = Object.fromEntries(new FormData(event.currentTarget)); try { await api(`/api/posts/${id}/faq`, { method: 'POST', body: JSON.stringify(values) }); await refresh(); openPost(id); } catch { notify(t('error')); } }
async function submitMeeting(event, id) { event.preventDefault(); const note = new FormData(event.currentTarget).get('note'); try { await api(`/api/posts/${id}/meetings`, { method: 'POST', body: JSON.stringify({ note }) }); await refresh(); openPost(id); notify(t('meetingSent')); } catch { notify(t('error')); } }
async function react(id, emoji) { try { await api(`/api/posts/${id}/reactions`, { method: 'POST', body: JSON.stringify({ emoji }) }); await refresh(); openPost(id); } catch { notify(t('error')); } }
async function reviewPost(id, decision, note = '') { try { await api(`/api/posts/${id}/approve`, { method: 'POST', body: JSON.stringify({ decision, note }) }); await refresh(); closeModal(); notify(decision === 'approve' ? t('reviewed') : t('requestedChanges')); } catch (error) { notify(error.message || t('error')); } }
function showNewPost() {
  const categories = ['Prozess','Zusammenarbeit','Produkt','People & Culture'];
  openModal(`<div class="eyebrow">${esc(t('newChange').toUpperCase())} · ${esc(state.user.department.toUpperCase())}</div><h2 id="modal-title">${esc(t('newTitle'))}</h2><p class="modal-lead">${esc(t('formIntro'))}</p><form id="new-post-form"><div class="form-grid"><div class="field full"><label>${esc(t('title'))} *</label><div class="form-grid"><input name="titleDe" maxlength="140" placeholder="${esc(t('formTitleDe'))}" /><input name="titleEn" maxlength="140" placeholder="${esc(t('formTitleEn'))}" /></div></div><div class="field"><label>${esc(t('category'))}</label><select name="category">${categories.map(c => `<option value="${esc(c)}">${esc(categoryLabel(c))}</option>`).join('')}</select></div><div class="field"><label>${esc(t('urgency'))}</label><select name="urgency"><option value="normal">${esc(t('normal'))}</option><option value="soon">${esc(t('soon'))}</option><option value="urgent">${esc(t('urgent'))}</option></select></div><div class="field"><label>${esc(t('participation'))}</label><select name="participation"><option value="none">${esc(t('noParticipation'))}</option><option value="feedback">${esc(t('feedback'))}</option><option value="co-create">${esc(t('coCreate'))}</option></select></div><div class="field"><label>${esc(t('audienceField'))}</label><select name="audience" id="audience-select"><option value="departments">${esc(t('areasOption'))}</option><option value="all">${esc(t('allOption'))}</option></select></div><div class="field full" id="departments-field"><label>${esc(t('departmentsField'))} *</label><div class="department-checks">${DEPARTMENTS.map(dep => `<label><input type="checkbox" name="departments" value="${esc(dep)}" ${dep === state.user.department ? 'checked' : ''} /><span>${esc(dep)}</span></label>`).join('')}</div></div><div class="field full"><label>${esc(t('sourceField'))}</label><input name="source" maxlength="180" placeholder="${esc(t('sourcePlaceholder'))}" /></div><div class="field full"><label>${esc(t('reasonField'))} *</label><textarea name="reasonDe" maxlength="2000" aria-label="DE" placeholder="DE · ${esc(t('reasonPlaceholder'))}"></textarea><textarea name="reasonEn" maxlength="2000" aria-label="EN" placeholder="EN · ${esc(t('reasonPlaceholder'))}"></textarea></div><div class="field full"><label>${esc(t('rationaleField'))} *</label><textarea name="rationaleDe" maxlength="2000" aria-label="DE" placeholder="DE · ${esc(t('rationalePlaceholder'))}"></textarea><textarea name="rationaleEn" maxlength="2000" aria-label="EN" placeholder="EN · ${esc(t('rationalePlaceholder'))}"></textarea></div><div class="field full"><label>${esc(t('impactField'))} *</label><textarea name="impactDe" maxlength="2000" aria-label="DE" placeholder="DE · ${esc(t('impactPlaceholder'))}"></textarea><textarea name="impactEn" maxlength="2000" aria-label="EN" placeholder="EN · ${esc(t('impactPlaceholder'))}"></textarea></div></div><p class="form-hint">${esc(t('requiredHint'))} ${esc(t('submissionHint'))}</p><div class="form-footer"><button type="button" class="secondary-button" id="cancel-form">${esc(t('cancel'))}</button><button class="primary-button">${esc(t('submitForReview'))} →</button></div></form>`);
  $('#audience-select').addEventListener('change', event => $('#departments-field').classList.toggle('hidden', event.target.value === 'all'));
  $('#cancel-form').addEventListener('click', closeModal);
  $('#new-post-form').addEventListener('submit', createPost);
}
async function createPost(event) {
  event.preventDefault(); const form = event.currentTarget, values = Object.fromEntries(new FormData(form));
  values.departments = [...form.querySelectorAll('input[name="departments"]:checked')].map(input => input.value);
  if (values.audience !== 'all' && !values.departments.length) return notify(t('chooseDepartment'));
  try { await api('/api/posts', { method: 'POST', body: JSON.stringify(values) }); await refresh(); closeModal(); state.view = 'feed'; render(); notify(t('submitted')); } catch (error) { notify(error.message || t('fillRequired')); }
}
function showApprovals() {
  const entries = state.pending.map(post => `<div class="approval-item"><div><b>${esc(titleFor(post))}</b><small>${esc(byId(post.authorId)?.name || '')} · ${esc(post.department || state.users.find(user => user.id === post.authorId)?.department || '')}</small><span class="tiny-badge">${esc(t(post.urgency))}</span></div><button data-approval-id="${esc(post.id)}">${esc(t('review'))} →</button></div>`).join('') || `<p class="meeting-note">${esc(t('approvalEmpty'))}</p>`;
  openModal(`<div class="eyebrow">${esc(t('navApprovals').toUpperCase())}</div><h2 id="modal-title">${esc(t('approvalTitle'))}</h2><div class="approval-list">${entries}</div>`);
  document.querySelectorAll('[data-approval-id]').forEach(button => button.addEventListener('click', () => openPost(button.dataset.approvalId)));
}
function showRules() { openModal(`<div class="eyebrow">DARÜBERHINAUS · COMMUNITY</div><h2 id="modal-title">${esc(t('rulesTitle'))}</h2><p class="modal-lead">${esc(t('rulesIntro'))}</p><ul class="rules-list">${['rule1','rule2','rule3','rule4','rule5','rule6'].map((key,index) => `<li><b>0${index+1}</b> &nbsp; ${esc(t(key))}</li>`).join('')}</ul>`); }
async function refresh() {
  try { const data = await api('/api/state'); state.user = data.user; state.users = data.users; state.posts = data.posts; state.pending = data.pending; state.language = state.user.language || 'de'; applyLanguage(); }
  catch (error) { console.error(error); notify(t('error')); }
}
function init() {
  const savedUser = localStorage.getItem('demo-user') || 'lena';
  api('/api/users').then(data => { state.users = data.users; const selected = state.users.some(user => user.id === savedUser) ? savedUser : 'lena'; state.user = state.users.find(user => user.id === selected); return refresh(); }).catch(() => notify(t('error')));
  $('#profile-select').addEventListener('change', async event => { localStorage.setItem('demo-user', event.target.value); state.user = state.users.find(user => user.id === event.target.value); await refresh(); });
  $('#language-toggle').addEventListener('click', async () => { const language = state.language === 'de' ? 'en' : 'de'; try { await api('/api/preferences', { method: 'POST', body: JSON.stringify({ language }) }); await refresh(); } catch { notify(t('error')); } });
  $('#digest-toggle').addEventListener('click', async () => { const digest = !state.user.digest; try { await api('/api/preferences', { method: 'POST', body: JSON.stringify({ digest }) }); await refresh(); notify(t(digest ? 'digestEnabled' : 'digestPaused')); } catch { notify(t('error')); } });
  $('#new-post-button').addEventListener('click', showNewPost); $('#community-link').addEventListener('click', showNewPost);
  $('#approval-nav').addEventListener('click', () => { state.view = 'approvals'; render(); showApprovals(); });
  document.querySelectorAll('.nav-item[data-view="feed"], .nav-item[data-view="saved"]').forEach(button => button.addEventListener('click', () => { state.view = button.dataset.view; render(); }));
  $('#rules-link').addEventListener('click', event => { event.preventDefault(); showRules(); });
  $('#filter-toggle').addEventListener('click', () => $('#filter-row').classList.toggle('open'));
  document.querySelectorAll('.filter-chip').forEach(button => button.addEventListener('click', () => { state.filter = button.dataset.filter; document.querySelectorAll('.filter-chip').forEach(item => item.classList.toggle('selected', item === button)); render(); }));
  $('#category-select').addEventListener('change', event => { state.category = event.target.value; render(); });
  $('#department-filter').addEventListener('click', () => { state.category = 'all'; state.filter = 'all'; state.view = 'feed'; render(); });
  $('#show-co-create').addEventListener('click', () => { state.view = 'feed'; state.filter = 'co-create'; document.querySelectorAll('.filter-chip').forEach(item => item.classList.toggle('selected', item.dataset.filter === 'co-create')); render(); });
  $('#open-briefing').addEventListener('click', () => { state.view = 'feed'; render(); document.querySelector('.feed-heading').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  $('#urgent-open').addEventListener('click', event => openPost(event.currentTarget.dataset.postId));
  $('#notification-button').addEventListener('click', () => { const urgent = state.posts.find(post => post.urgency === 'urgent'); urgent ? openPost(urgent.id) : notify(t('emptyShort')); });
  $('#modal-close').addEventListener('click', closeModal); $('#modal-backdrop').addEventListener('click', event => { if (event.target === $('#modal-backdrop')) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });
}
init();
