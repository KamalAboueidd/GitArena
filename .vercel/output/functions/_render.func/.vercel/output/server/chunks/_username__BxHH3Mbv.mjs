import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { c as renderComponent, h as renderTemplate } from "./jsx-runtime_D__lTzAx.mjs";
import { t as createAstro } from "./compiler_Dgyz3ZRF.mjs";
import { _ as ARENA_LEVELS, a as logoutAccount, c as updateAuthUser, d as loadAllPracticeData, f as NOTES_EVENT, g as ARENA_CHALLENGES, h as loadArenaState, i as getAuthState, l as PROGRESS_EVENT, m as ARENA_SYNC_EVENT, n as AUTH_EVENT, o as openAuthModal, p as loadNotes, r as PRACTICE_SYNC_EVENT, s as syncWithCloud, t as $$BaseLayout, u as getCompletedSlugs, v as getArenaRank, y as createComponent } from "./BaseLayout_C0KJIzNX.mjs";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Award, BookOpen, Camera, Check, CheckCircle2, ChevronDown, ChevronUp, Clock, Cloud, ImagePlus, LogOut, Mail, Move, RefreshCw, Share2, StickyNote, Terminal, Trophy, X, ZoomIn, ZoomOut } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { t as ALL_TOPICS } from "./topics_B62Rf8Fi.mjs";
import { l as getDb } from "./auth_DlTvoy63.mjs";
import { t as getPublicProfileByUsername } from "./public_BLtV-Xiq.mjs";
// src/components/AvatarCropModal.jsx
function AvatarCropModal({ open, onClose, initialImage = "" }) {
	const [imageSrc, setImageSrc] = useState(initialImage);
	const [zoom, setZoom] = useState(1.1);
	const [offset, setOffset] = useState({
		x: 0,
		y: 0
	});
	const [dragging, setDragging] = useState(false);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");
	const dragStartRef = useRef({
		x: 0,
		y: 0,
		ox: 0,
		oy: 0
	});
	const imgRef = useRef(null);
	const fileRef = useRef(null);
	useEffect(() => {
		if (!open) return;
		setError("");
		setZoom(1.1);
		setOffset({
			x: 0,
			y: 0
		});
	}, [open]);
	if (!open) return null;
	function handlePickFile(e) {
		setError("");
		const file = e.target.files?.[0];
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			setError("Please choose an image file.");
			return;
		}
		const reader = new FileReader();
		reader.onload = () => {
			setImageSrc(String(reader.result || ""));
			setZoom(1.15);
			setOffset({
				x: 0,
				y: 0
			});
		};
		reader.readAsDataURL(file);
		e.target.value = "";
	}
	function startDrag(clientX, clientY) {
		setDragging(true);
		dragStartRef.current = {
			x: clientX,
			y: clientY,
			ox: offset.x,
			oy: offset.y
		};
	}
	function moveDrag(clientX, clientY) {
		if (!dragging) return;
		const dx = clientX - dragStartRef.current.x;
		const dy = clientY - dragStartRef.current.y;
		setOffset({
			x: Math.max(-140, Math.min(140, dragStartRef.current.ox + dx)),
			y: Math.max(-140, Math.min(140, dragStartRef.current.oy + dy))
		});
	}
	async function handleSave() {
		if (!imageSrc || !imgRef.current) return;
		setSaving(true);
		setError("");
		try {
			const img = imgRef.current;
			const outSize = 256;
			const previewSize = 220;
			const canvas = document.createElement("canvas");
			canvas.width = outSize;
			canvas.height = outSize;
			const ctx = canvas.getContext("2d");
			const naturalW = img.naturalWidth || outSize;
			const naturalH = img.naturalHeight || outSize;
			const drawScale = Math.max(previewSize / naturalW, previewSize / naturalH) * zoom * (outSize / previewSize);
			const drawW = naturalW * drawScale;
			const drawH = naturalH * drawScale;
			const ratio = outSize / previewSize;
			const drawX = (outSize - drawW) / 2 + offset.x * ratio;
			const drawY = (outSize - drawH) / 2 + offset.y * ratio;
			ctx.fillStyle = "#FFFFFF";
			ctx.fillRect(0, 0, outSize, outSize);
			ctx.drawImage(img, drawX, drawY, drawW, drawH);
			let dataUrl = canvas.toDataURL("image/webp", .85);
			if (!dataUrl.startsWith("data:image/webp")) dataUrl = canvas.toDataURL("image/jpeg", .85);
			const res = await fetch("/api/profile/avatar", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ avatarUrl: dataUrl })
			});
			const data = await res.json().catch(() => ({}));
			if (!res.ok || !data.ok) setError(data.error || "Could not save photo.");
			else {
				updateAuthUser({ avatarUrl: dataUrl });
				onClose();
			}
		} catch {
			setError("Failed to process image.");
		} finally {
			setSaving(false);
		}
	}
	return /* @__PURE__ */ jsx("div", {
		className: "ga-modal-backdrop",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Edit profile photo",
		onClick: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		children: /* @__PURE__ */ jsxs("div", {
			className: "brutal-card ga-auth-modal",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "ga-modal-header",
				children: [/* @__PURE__ */ jsx("span", { children: "Profile Photo" }), /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "ga-icon-close",
					onClick: onClose,
					"aria-label": "Close",
					children: /* @__PURE__ */ jsx(X, {
						size: 17,
						strokeWidth: 2.5
					})
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "ga-modal-body pf-crop-body",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "pf-crop-stage",
						onMouseDown: (e) => startDrag(e.clientX, e.clientY),
						onMouseMove: (e) => moveDrag(e.clientX, e.clientY),
						onMouseUp: () => setDragging(false),
						onMouseLeave: () => setDragging(false),
						onTouchStart: (e) => {
							const t = e.touches[0];
							if (t) startDrag(t.clientX, t.clientY);
						},
						onTouchMove: (e) => {
							const t = e.touches[0];
							if (t) moveDrag(t.clientX, t.clientY);
						},
						onTouchEnd: () => setDragging(false),
						children: imageSrc ? /* @__PURE__ */ jsx("img", {
							ref: imgRef,
							src: imageSrc,
							alt: "Crop preview",
							crossOrigin: "anonymous",
							draggable: false,
							className: "pf-crop-img",
							style: { transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})` }
						}) : /* @__PURE__ */ jsxs("div", {
							className: "pf-crop-empty",
							children: [/* @__PURE__ */ jsx(ImagePlus, {
								size: 28,
								strokeWidth: 2.2
							}), /* @__PURE__ */ jsx("span", { children: "Choose an image below" })]
						})
					}),
					imageSrc && /* @__PURE__ */ jsxs("div", {
						className: "pf-crop-hint",
						children: [/* @__PURE__ */ jsx(Move, {
							size: 13,
							strokeWidth: 2.3
						}), /* @__PURE__ */ jsx("span", { children: "Drag to adjust position · Use slider to zoom" })]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "pf-zoom-row",
						children: [
							/* @__PURE__ */ jsx(ZoomOut, {
								size: 15,
								strokeWidth: 2.4
							}),
							/* @__PURE__ */ jsx("input", {
								type: "range",
								min: "1",
								max: "3",
								step: "0.05",
								value: zoom,
								onChange: (e) => setZoom(Number(e.target.value)),
								className: "pf-zoom-slider",
								"aria-label": "Zoom"
							}),
							/* @__PURE__ */ jsx(ZoomIn, {
								size: 15,
								strokeWidth: 2.4
							})
						]
					}),
					error && /* @__PURE__ */ jsx("div", {
						className: "ga-form-error",
						children: error
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "pf-crop-actions",
						children: [
							/* @__PURE__ */ jsxs("button", {
								type: "button",
								className: "brutal-btn",
								onClick: () => fileRef.current?.click(),
								children: [/* @__PURE__ */ jsx(ImagePlus, {
									size: 15,
									strokeWidth: 2.4
								}), /* @__PURE__ */ jsx("span", { children: "Choose Photo" })]
							}),
							/* @__PURE__ */ jsx("input", {
								ref: fileRef,
								type: "file",
								accept: "image/*",
								style: { display: "none" },
								onChange: handlePickFile
							}),
							/* @__PURE__ */ jsxs("button", {
								type: "button",
								className: "brutal-btn brutal-btn-primary",
								disabled: !imageSrc || saving,
								onClick: handleSave,
								children: [/* @__PURE__ */ jsx(Check, {
									size: 15,
									strokeWidth: 2.5
								}), /* @__PURE__ */ jsx("span", { children: saving ? "Saving..." : "Save Photo" })]
							})
						]
					})
				]
			})]
		})
	});
}
// src/components/ProfileDashboard.jsx
var RANK_TIERS = [
	{
		name: "Newbie",
		minXp: 0,
		color: "#6B7280",
		bg: "#F3F4F6"
	},
	{
		name: "Pupil",
		minXp: 300,
		color: "#15803D",
		bg: "#DCFCE7"
	},
	{
		name: "Specialist",
		minXp: 800,
		color: "#0369A1",
		bg: "#E0F2FE"
	},
	{
		name: "Expert",
		minXp: 1600,
		color: "#4338CA",
		bg: "#E0E7FF"
	},
	{
		name: "Candidate Master",
		minXp: 2800,
		color: "#7E22CE",
		bg: "#F3E8FF"
	},
	{
		name: "Grandmaster",
		minXp: 4200,
		color: "#FF5A36",
		bg: "#FFEDD5"
	}
];
function computeRank(xp) {
	let current = RANK_TIERS[0];
	for (const tier of RANK_TIERS) if (xp >= tier.minXp) current = tier;
	return current;
}
function ProviderBadge({ provider }) {
	if (provider === "google") return /* @__PURE__ */ jsxs("span", {
		className: "pf-provider-pill",
		children: [/* @__PURE__ */ jsxs("svg", {
			width: "12",
			height: "12",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ jsx("path", {
					fill: "#4285F4",
					d: "M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
				}),
				/* @__PURE__ */ jsx("path", {
					fill: "#34A853",
					d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
				}),
				/* @__PURE__ */ jsx("path", {
					fill: "#FBBC05",
					d: "M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
				}),
				/* @__PURE__ */ jsx("path", {
					fill: "#EA4335",
					d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
				})
			]
		}), /* @__PURE__ */ jsx("span", { children: "Google" })]
	});
	if (provider === "github") return /* @__PURE__ */ jsxs("span", {
		className: "pf-provider-pill",
		children: [/* @__PURE__ */ jsx("svg", {
			width: "12",
			height: "12",
			viewBox: "0 0 24 24",
			fill: "currentColor",
			"aria-hidden": "true",
			children: /* @__PURE__ */ jsx("path", { d: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" })
		}), /* @__PURE__ */ jsx("span", { children: "GitHub" })]
	});
	return /* @__PURE__ */ jsxs("span", {
		className: "pf-provider-pill",
		children: [/* @__PURE__ */ jsx(Mail, {
			size: 12,
			strokeWidth: 2.4
		}), /* @__PURE__ */ jsx("span", { children: "Email" })]
	});
}
function ProfileDashboard({ topics = [], publicData = null }) {
	const [auth, setAuth] = useState({
		authenticated: false,
		user: null,
		syncing: false
	});
	const [completedSlugs, setCompletedSlugs] = useState(publicData?.completedTopics || []);
	const [practiceByLesson, setPracticeByLesson] = useState(publicData?.practiceByLesson || {});
	const [arenaState, setArenaState] = useState(publicData?.arenaState || { challenges: {} });
	const [noteCount, setNoteCount] = useState(0);
	const [activeTab, setActiveTab] = useState("progress");
	const [expandedSol, setExpandedSol] = useState(null);
	const [cropOpen, setCropOpen] = useState(false);
	const [copiedShare, setCopiedShare] = useState(false);
	const isPublicRoute = Boolean(publicData?.profile?.username);
	const isOwner = !isPublicRoute || auth.authenticated && auth.user?.username === publicData?.profile?.username;
	useEffect(() => {
		setAuth(getAuthState());
		const onAuth = (e) => setAuth(e.detail || getAuthState());
		window.addEventListener(AUTH_EVENT, onAuth);
		if (isOwner) {
			const refreshAll = () => {
				setCompletedSlugs(getCompletedSlugs());
				setPracticeByLesson(loadAllPracticeData().byLesson || {});
				setArenaState(loadArenaState());
				setNoteCount(loadNotes().length);
			};
			refreshAll();
			window.addEventListener(PROGRESS_EVENT, refreshAll);
			window.addEventListener(PRACTICE_SYNC_EVENT, refreshAll);
			window.addEventListener(ARENA_SYNC_EVENT, refreshAll);
			window.addEventListener(NOTES_EVENT, refreshAll);
			return () => {
				window.removeEventListener(AUTH_EVENT, onAuth);
				window.removeEventListener(PROGRESS_EVENT, refreshAll);
				window.removeEventListener(PRACTICE_SYNC_EVENT, refreshAll);
				window.removeEventListener(ARENA_SYNC_EVENT, refreshAll);
				window.removeEventListener(NOTES_EVENT, refreshAll);
			};
		}
		return () => window.removeEventListener(AUTH_EVENT, onAuth);
	}, [isOwner]);
	const stats = useMemo(() => {
		let totalQuizCorrect = 0;
		let totalQuizAnswered = 0;
		let completedQuizzes = 0;
		for (const lesson of Object.values(practiceByLesson)) {
			if (!lesson || typeof lesson !== "object") continue;
			const answers = Object.values(lesson.answers || {});
			totalQuizAnswered += answers.length;
			totalQuizCorrect += answers.filter((a) => a && a.isCorrect).length;
			if (lesson.completed) completedQuizzes += 1;
		}
		const challengesMap = arenaState?.challenges || {};
		const solvedChallengeIds = new Set(Object.entries(challengesMap).filter(([, val]) => val && val.solved).map(([id]) => id));
		const solvedArenaCount = solvedChallengeIds.size;
		const xp = completedSlugs.length * 100 + totalQuizCorrect * 15 + completedQuizzes * 50 + solvedArenaCount * 50;
		const rankTier = computeRank(xp);
		const arenaRank = getArenaRank(solvedArenaCount);
		const levelBreakdown = ARENA_LEVELS.map((lvl) => {
			const lvlChallenges = ARENA_CHALLENGES.filter((c) => Number(c.level) === lvl.id);
			const solvedInLevel = lvlChallenges.filter((c) => solvedChallengeIds.has(c.id)).length;
			const pct = lvlChallenges.length > 0 ? Math.round(solvedInLevel / lvlChallenges.length * 100) : 0;
			return {
				...lvl,
				total: lvlChallenges.length,
				solved: solvedInLevel,
				pct
			};
		});
		const solvedList = ARENA_CHALLENGES.filter((c) => solvedChallengeIds.has(c.id));
		const recentSolutions = ARENA_CHALLENGES.map((ch) => {
			const progress = challengesMap[ch.id];
			if (!progress || !progress.solved) return null;
			return {
				id: ch.id,
				code: ch.code,
				title: ch.title,
				level: ch.level,
				totalSteps: ch.steps.length,
				completedSteps: progress.completedSteps || 0,
				solved: Boolean(progress.solved),
				commands: Array.isArray(progress.commands) ? progress.commands : [],
				updatedAt: progress.solvedAt || progress.updatedAt || 0
			};
		}).filter(Boolean).sort((a, b) => b.updatedAt - a.updatedAt);
		const recentQuizzes = topics.map((t) => {
			const lesson = practiceByLesson[t.slug];
			if (!lesson || !lesson.answers || Object.keys(lesson.answers).length === 0) return null;
			const answerEntries = Object.values(lesson.answers);
			const correct = answerEntries.filter((a) => a && a.isCorrect).length;
			const commandAnswers = answerEntries.filter((a) => a && a.commandInput).map((a) => ({
				cmd: a.commandInput,
				isCorrect: a.isCorrect
			}));
			return {
				slug: t.slug,
				number: t.number,
				title: t.title,
				correct,
				answered: answerEntries.length,
				completed: Boolean(lesson.completed),
				commandAnswers,
				updatedAt: lesson.updatedAt || 0
			};
		}).filter(Boolean).sort((a, b) => b.updatedAt - a.updatedAt);
		return {
			xp,
			rankTier,
			arenaRank,
			totalQuizCorrect,
			totalQuizAnswered,
			solvedArenaCount,
			solvedList,
			recentSolutions,
			recentQuizzes,
			levelBreakdown
		};
	}, [
		completedSlugs,
		practiceByLesson,
		arenaState,
		topics
	]);
	const username = publicData?.profile?.username || auth.user?.username || "";
	const email = isOwner ? auth.user?.email || "" : "";
	const displayHandle = username || (email ? email.split("@")[0] : "Guest Learner");
	const avatarUrl = isOwner && auth.user?.avatarUrl || publicData?.profile?.avatarUrl || "";
	const authProvider = isOwner && auth.user?.authProvider || publicData?.profile?.authProvider || "email";
	const initial = displayHandle ? displayHandle[0].toUpperCase() : "G";
	const coursePct = topics.length > 0 ? Math.round(completedSlugs.length / topics.length * 100) : 0;
	function handleShareProfile() {
		if (!username || typeof window === "undefined") return;
		const shareUrl = `${window.location.origin}/profile/${username}`;
		navigator.clipboard?.writeText(shareUrl).then(() => {
			setCopiedShare(true);
			setTimeout(() => setCopiedShare(false), 1800);
		});
	}
	return /* @__PURE__ */ jsxs("div", {
		className: "container pf-wrap",
		children: [
			/* @__PURE__ */ jsxs("section", {
				className: "brutal-card pf-hero-card pf-hero-borderless",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "pf-identity",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "pf-name-row",
							children: /* @__PURE__ */ jsx("h1", {
								className: "pf-handle",
								children: displayHandle
							})
						}),
						/* @__PURE__ */ jsx("p", {
							className: "pf-email-line",
							children: isOwner ? auth.authenticated && email ? email : "Local session — Sign in to get your shareable profile link and sync progress." : `Public GitArena Profile · /profile/${username}`
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "pf-identity-actions",
							children: [
								isOwner && username && /* @__PURE__ */ jsxs("button", {
									type: "button",
									className: "brutal-btn brutal-btn-secondary pf-sm-btn",
									onClick: handleShareProfile,
									children: [copiedShare ? /* @__PURE__ */ jsx(Check, {
										size: 14,
										strokeWidth: 2.6
									}) : /* @__PURE__ */ jsx(Share2, {
										size: 14,
										strokeWidth: 2.4
									}), /* @__PURE__ */ jsx("span", { children: copiedShare ? "Link Copied!" : "Share Profile" })]
								}),
								isOwner && auth.authenticated && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("button", {
									type: "button",
									className: "brutal-btn pf-sm-btn pf-sync-btn",
									onClick: () => syncWithCloud("pull"),
									disabled: auth.syncing,
									children: [/* @__PURE__ */ jsx(RefreshCw, {
										size: 14,
										strokeWidth: 2.4
									}), /* @__PURE__ */ jsx("span", { children: auth.syncing ? "Syncing..." : "Sync Now" })]
								}), /* @__PURE__ */ jsxs("button", {
									type: "button",
									className: "brutal-btn pf-sm-btn",
									onClick: () => logoutAccount(),
									children: [/* @__PURE__ */ jsx(LogOut, {
										size: 14,
										strokeWidth: 2.4
									}), /* @__PURE__ */ jsx("span", { children: "Sign Out" })]
								})] }),
								isOwner && !auth.authenticated && /* @__PURE__ */ jsxs("button", {
									type: "button",
									className: "brutal-btn brutal-btn-primary pf-sm-btn",
									onClick: () => openAuthModal("Sign in to save your progress and get your shareable profile link."),
									children: [/* @__PURE__ */ jsx(Cloud, {
										size: 14,
										strokeWidth: 2.5
									}), /* @__PURE__ */ jsx("span", { children: "Sign in to Sync" })]
								})
							]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "pf-avatar-col",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "pf-avatar-frame pf-avatar-lg",
						children: [avatarUrl ? /* @__PURE__ */ jsx("img", {
							src: avatarUrl,
							alt: displayHandle,
							className: "pf-avatar-img"
						}) : /* @__PURE__ */ jsx("div", {
							className: "pf-avatar-fallback",
							style: {
								backgroundColor: stats.rankTier.bg,
								color: stats.rankTier.color
							},
							children: initial
						}), isOwner && auth.authenticated && /* @__PURE__ */ jsx("button", {
							type: "button",
							className: "pf-avatar-edit-btn",
							onClick: () => setCropOpen(true),
							title: "Change & zoom photo",
							"aria-label": "Edit profile photo",
							children: /* @__PURE__ */ jsx(Camera, {
								size: 14,
								strokeWidth: 2.5
							})
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "pf-under-avatar",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "pf-rank-pill",
							style: {
								backgroundColor: stats.rankTier.bg,
								color: stats.rankTier.color
							},
							children: [/* @__PURE__ */ jsx(Award, {
								size: 13,
								strokeWidth: 2.6
							}), /* @__PURE__ */ jsx("span", { children: stats.rankTier.name })]
						}), (auth.authenticated || isPublicRoute) && /* @__PURE__ */ jsx(ProviderBadge, { provider: authProvider })]
					})]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "pf-tabs-bar",
				role: "tablist",
				"aria-label": "Profile sections",
				children: [/* @__PURE__ */ jsxs("button", {
					type: "button",
					role: "tab",
					"aria-selected": activeTab === "progress",
					className: `brutal-btn pf-tab-btn ${activeTab === "progress" ? "brutal-btn-primary" : ""}`,
					onClick: () => setActiveTab("progress"),
					children: [/* @__PURE__ */ jsx(BookOpen, {
						size: 15,
						strokeWidth: 2.4
					}), /* @__PURE__ */ jsx("span", { children: "Course Progress" })]
				}), /* @__PURE__ */ jsxs("button", {
					type: "button",
					role: "tab",
					"aria-selected": activeTab === "solutions",
					className: `brutal-btn pf-tab-btn ${activeTab === "solutions" ? "brutal-btn-primary" : ""}`,
					onClick: () => setActiveTab("solutions"),
					children: [/* @__PURE__ */ jsx(Terminal, {
						size: 15,
						strokeWidth: 2.4
					}), /* @__PURE__ */ jsxs("span", { children: [
						"Last Solutions (",
						stats.recentSolutions.length + stats.recentQuizzes.length,
						")"
					] })]
				})]
			}),
			activeTab === "progress" && !isOwner && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("section", {
				className: "brutal-card pf-section-card",
				children: [/* @__PURE__ */ jsx("div", {
					className: "pf-section-head",
					children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", { children: "Enrolled Course" }), /* @__PURE__ */ jsx("p", { children: "Course progress & hands-on GitLabs achievements." })] })
				}), /* @__PURE__ */ jsxs("div", {
					className: "pf-public-course-card",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "pf-public-course-top",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", { children: "Git & GitHub Mastery" }), /* @__PURE__ */ jsxs("p", { children: [
							completedSlugs.length,
							" of ",
							topics.length,
							" lessons completed · Git Labs Score:",
							" ",
							stats.totalQuizCorrect,
							"/",
							topics.length * 8 || 144
						] })] }), /* @__PURE__ */ jsxs("span", {
							className: "pf-public-pct-badge",
							children: [coursePct, "%"]
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: "pf-progress-track",
						children: /* @__PURE__ */ jsx("div", {
							className: "pf-progress-fill",
							style: { width: `${coursePct}%` }
						})
					})]
				})]
			}), /* @__PURE__ */ jsxs("section", {
				className: "brutal-card pf-section-card",
				children: [/* @__PURE__ */ jsx("div", {
					className: "pf-section-head",
					children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", { children: "GitLabs Skill Levels" }), /* @__PURE__ */ jsxs("p", { children: [
						stats.solvedArenaCount,
						" / ",
						ARENA_CHALLENGES.length,
						" challenges solved · Rank:",
						" ",
						stats.arenaRank
					] })] })
				}), /* @__PURE__ */ jsx("div", {
					className: "pf-levels-grid",
					children: stats.levelBreakdown.map((lvl) => /* @__PURE__ */ jsxs("div", {
						className: "pf-level-item",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "pf-level-top",
							children: [/* @__PURE__ */ jsx("span", {
								className: "pf-level-title",
								children: lvl.title
							}), /* @__PURE__ */ jsxs("span", {
								className: "pf-level-count",
								children: [
									lvl.solved,
									"/",
									lvl.total
								]
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "pf-progress-track",
							children: /* @__PURE__ */ jsx("div", {
								className: "pf-progress-fill",
								style: { width: `${lvl.pct}%` }
							})
						})]
					}, lvl.id))
				})]
			})] }),
			activeTab === "progress" && isOwner && /* @__PURE__ */ jsxs(Fragment$1, { children: [
				/* @__PURE__ */ jsxs("section", {
					className: `pf-stats-grid ${!isOwner ? "is-public-stats" : ""}`,
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "brutal-card pf-stat-card",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "pf-stat-head",
									children: [/* @__PURE__ */ jsx(BookOpen, {
										size: 17,
										strokeWidth: 2.4,
										style: { color: "var(--color-accent-primary)" }
									}), /* @__PURE__ */ jsx("span", { children: "Course Progress" })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "pf-stat-num",
									children: [
										completedSlugs.length,
										" ",
										/* @__PURE__ */ jsxs("span", {
											className: "pf-stat-den",
											children: ["/ ", topics.length]
										})
									]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "pf-stat-sub",
									children: [coursePct, "% topics completed"]
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "brutal-card pf-stat-card",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "pf-stat-head",
									children: [/* @__PURE__ */ jsx(Terminal, {
										size: 17,
										strokeWidth: 2.4,
										style: { color: "var(--color-accent-primary)" }
									}), /* @__PURE__ */ jsx("span", { children: "Git Labs Score" })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "pf-stat-num",
									children: [
										stats.totalQuizCorrect,
										" ",
										/* @__PURE__ */ jsxs("span", {
											className: "pf-stat-den",
											children: ["/ ", topics.length * 8 || 144]
										})
									]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "pf-stat-sub",
									children: "Correct quiz answers"
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "brutal-card pf-stat-card",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "pf-stat-head",
									children: [/* @__PURE__ */ jsx(Trophy, {
										size: 17,
										strokeWidth: 2.4,
										style: { color: "var(--color-accent-primary)" }
									}), /* @__PURE__ */ jsx("span", { children: "GitLabs Challenges" })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "pf-stat-num",
									children: [
										stats.solvedArenaCount,
										" ",
										/* @__PURE__ */ jsxs("span", {
											className: "pf-stat-den",
											children: ["/ ", ARENA_CHALLENGES.length]
										})
									]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "pf-stat-sub",
									children: ["Rank: ", stats.arenaRank]
								})
							]
						}),
						isOwner && /* @__PURE__ */ jsxs("a", {
							href: "/notes",
							className: "brutal-card pf-stat-card pf-stat-link",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "pf-stat-head",
									children: [/* @__PURE__ */ jsx(StickyNote, {
										size: 17,
										strokeWidth: 2.4,
										style: { color: "var(--color-accent-primary)" }
									}), /* @__PURE__ */ jsx("span", { children: "Keep Notes" })]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "pf-stat-num",
									children: noteCount
								}),
								/* @__PURE__ */ jsx("div", {
									className: "pf-stat-sub",
									children: "Open notebook →"
								})
							]
						})
					]
				}),
				isOwner && /* @__PURE__ */ jsx("section", {
					className: "brutal-card pf-section-card pf-cert-banner",
					children: /* @__PURE__ */ jsxs("div", {
						className: "pf-section-head",
						style: { marginBottom: 0 },
						children: [/* @__PURE__ */ jsxs("div", {
							style: {
								display: "flex",
								alignItems: "center",
								gap: "0.85rem"
							},
							children: [/* @__PURE__ */ jsx("div", {
								className: "cert-gate-icon",
								style: {
									width: 46,
									height: 46,
									margin: 0
								},
								children: /* @__PURE__ */ jsx(Award, {
									size: 22,
									strokeWidth: 2.4
								})
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
								style: { marginBottom: "0.15rem" },
								children: "GitArena Completion Certificate"
							}), /* @__PURE__ */ jsx("p", { children: completedSlugs.length >= (topics.length || 18) ? "All 18 lessons completed! Claim and download your official certificate." : `Complete all ${topics.length || 18} lessons (${completedSlugs.length}/${topics.length || 18}) to unlock your certificate.` })] })]
						}), /* @__PURE__ */ jsxs("a", {
							href: "/certificate",
							className: `brutal-btn ${completedSlugs.length >= (topics.length || 18) ? "brutal-btn-primary" : "brutal-btn-secondary"} pf-sm-btn`,
							children: [/* @__PURE__ */ jsx("span", { children: completedSlugs.length >= (topics.length || 18) ? "Claim Certificate" : "View Status" }), /* @__PURE__ */ jsx(ArrowRight, {
								size: 14,
								strokeWidth: 2.5
							})]
						})]
					})
				}),
				/* @__PURE__ */ jsxs("section", {
					className: "brutal-card pf-section-card",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "pf-section-head",
							children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", { children: "GitLabs Skill Levels" }), /* @__PURE__ */ jsx("p", { children: "Hands-on team simulation progress across all 4 tiers." })] }), /* @__PURE__ */ jsxs("a", {
								href: stats.solvedArenaCount === 0 ? "/arena?challenge=arena-01" : "/arena",
								className: "brutal-btn brutal-btn-secondary pf-sm-btn",
								children: [/* @__PURE__ */ jsx("span", { children: "Open GitLabs" }), /* @__PURE__ */ jsx(ArrowRight, {
									size: 14,
									strokeWidth: 2.5
								})]
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "pf-levels-grid",
							children: stats.levelBreakdown.map((lvl) => /* @__PURE__ */ jsxs("div", {
								className: "pf-level-item",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "pf-level-top",
									children: [/* @__PURE__ */ jsx("span", {
										className: "pf-level-title",
										children: lvl.title
									}), /* @__PURE__ */ jsxs("span", {
										className: "pf-level-count",
										children: [
											lvl.solved,
											"/",
											lvl.total
										]
									})]
								}), /* @__PURE__ */ jsx("div", {
									className: "pf-progress-track",
									children: /* @__PURE__ */ jsx("div", {
										className: "pf-progress-fill",
										style: { width: `${lvl.pct}%` }
									})
								})]
							}, lvl.id))
						}),
						stats.solvedList.length > 0 && /* @__PURE__ */ jsxs("div", {
							className: "pf-solved-wrap",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "pf-solved-label",
								children: [
									"Solved GitLabs Challenges (",
									stats.solvedList.length,
									")"
								]
							}), /* @__PURE__ */ jsx("div", {
								className: "pf-solved-pills",
								children: stats.solvedList.map((ch) => /* @__PURE__ */ jsxs("a", {
									href: `/arena?challenge=${ch.id}`,
									className: "pf-solved-pill",
									children: [/* @__PURE__ */ jsx(CheckCircle2, {
										size: 13,
										strokeWidth: 2.5,
										style: { color: "#16a34a" }
									}), /* @__PURE__ */ jsxs("span", { children: [
										ch.code,
										" · ",
										ch.title
									] })]
								}, ch.id))
							})]
						})
					]
				}),
				/* @__PURE__ */ jsxs("section", {
					className: "brutal-card pf-section-card",
					children: [/* @__PURE__ */ jsx("div", {
						className: "pf-section-head",
						children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", { children: "Git & GitHub Course Roadmap" }), /* @__PURE__ */ jsx("p", { children: "Studied lessons and Git Labs quiz scores." })] })
					}), /* @__PURE__ */ jsx("div", {
						className: "pf-topics-grid",
						children: topics.map((topic) => {
							const isStudied = completedSlugs.includes(topic.slug);
							const lessonData = practiceByLesson[topic.slug];
							const answers = Object.values(lessonData?.answers || {});
							const correct = answers.filter((a) => a && a.isCorrect).length;
							const totalAttempted = answers.length;
							return /* @__PURE__ */ jsxs("a", {
								href: `/topics/${topic.slug}`,
								className: `pf-topic-row ${isStudied ? "is-studied" : ""}`,
								children: [/* @__PURE__ */ jsxs("div", {
									className: "pf-topic-left",
									children: [/* @__PURE__ */ jsx("span", {
										className: "pf-topic-num",
										children: String(topic.number).padStart(2, "0")
									}), /* @__PURE__ */ jsx("span", {
										className: "pf-topic-title",
										children: topic.title
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "pf-topic-badges",
									children: [totalAttempted > 0 && /* @__PURE__ */ jsxs("span", {
										className: "pf-score-badge",
										children: [correct, "/8"]
									}), isStudied ? /* @__PURE__ */ jsxs("span", {
										className: "pf-status-badge is-done",
										children: [/* @__PURE__ */ jsx(CheckCircle2, {
											size: 13,
											strokeWidth: 2.6
										}), /* @__PURE__ */ jsx("span", { children: "Studied" })]
									}) : /* @__PURE__ */ jsx("span", {
										className: "pf-status-badge",
										children: "Pending"
									})]
								})]
							}, topic.slug);
						})
					})]
				})
			] }),
			activeTab === "solutions" && /* @__PURE__ */ jsxs("section", {
				className: "brutal-card pf-section-card",
				children: [/* @__PURE__ */ jsx("div", {
					className: "pf-section-head",
					children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", { children: "Last Solutions" }), /* @__PURE__ */ jsx("p", { children: "Recent GitLabs challenge submissions, submitted commands, and quiz results." })] })
				}), stats.recentSolutions.length === 0 && stats.recentQuizzes.length === 0 ? /* @__PURE__ */ jsxs("div", {
					className: "pf-empty-solutions",
					children: [/* @__PURE__ */ jsx("p", { children: "No submissions yet." }), /* @__PURE__ */ jsxs("a", {
						href: "/arena?challenge=arena-01",
						className: "brutal-btn brutal-btn-primary pf-sm-btn",
						children: [/* @__PURE__ */ jsx("span", { children: "Start Challenge #01" }), /* @__PURE__ */ jsx(ArrowRight, {
							size: 14,
							strokeWidth: 2.5
						})]
					})]
				}) : /* @__PURE__ */ jsxs("div", {
					className: "pf-solutions-list",
					children: [stats.recentSolutions.map((sol) => {
						const isOpen = expandedSol === sol.id;
						return /* @__PURE__ */ jsxs("div", {
							className: "pf-solution-card",
							children: [/* @__PURE__ */ jsxs("button", {
								type: "button",
								className: "pf-solution-header",
								onClick: () => setExpandedSol(isOpen ? null : sol.id),
								children: [/* @__PURE__ */ jsxs("div", {
									className: "pf-solution-title-wrap",
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "pf-topic-num",
											children: sol.code
										}),
										/* @__PURE__ */ jsx("span", {
											className: "pf-solution-title",
											children: sol.title
										}),
										/* @__PURE__ */ jsxs("span", {
											className: "pf-solution-lvl",
											children: ["Level ", sol.level]
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "pf-solution-meta",
									children: [
										sol.updatedAt > 0 && /* @__PURE__ */ jsxs("span", {
											className: "pf-solution-time",
											children: [/* @__PURE__ */ jsx(Clock, {
												size: 12,
												strokeWidth: 2.3
											}), /* @__PURE__ */ jsx("span", { children: new Date(sol.updatedAt).toLocaleDateString(void 0, {
												month: "short",
												day: "numeric"
											}) })]
										}),
										/* @__PURE__ */ jsx("span", {
											className: `pf-verdict-badge ${sol.solved ? "is-accepted" : "is-partial"}`,
											children: sol.solved ? "Accepted" : `${sol.completedSteps}/${sol.totalSteps} steps`
										}),
										isOpen ? /* @__PURE__ */ jsx(ChevronUp, { size: 15 }) : /* @__PURE__ */ jsx(ChevronDown, { size: 15 })
									]
								})]
							}), isOpen && sol.commands.length > 0 && /* @__PURE__ */ jsx("div", {
								className: "pf-solution-body",
								children: /* @__PURE__ */ jsx("div", {
									className: "pf-solution-terminal",
									children: sol.commands.map((entry, cIdx) => /* @__PURE__ */ jsxs("div", {
										className: "pf-sol-cmd-row",
										children: [/* @__PURE__ */ jsxs("code", {
											className: "pf-sol-cmd",
											children: [
												/* @__PURE__ */ jsx("span", {
													className: "pf-sol-prompt",
													children: "$"
												}),
												" ",
												entry.command
											]
										}), entry.explanationAr && /* @__PURE__ */ jsx("span", {
											className: "pf-sol-note rtl-text",
											children: entry.explanationAr
										})]
									}, cIdx))
								})
							})]
						}, sol.id);
					}), stats.recentQuizzes.map((qz) => /* @__PURE__ */ jsxs("div", {
						className: "pf-solution-card",
						children: [/* @__PURE__ */ jsxs("a", {
							href: `/topics/${qz.slug}`,
							className: "pf-solution-header pf-quiz-link-row",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "pf-solution-title-wrap",
								children: [/* @__PURE__ */ jsx("span", {
									className: "pf-topic-num",
									children: String(qz.number).padStart(2, "0")
								}), /* @__PURE__ */ jsxs("span", {
									className: "pf-solution-title",
									children: [qz.title, " · Git Labs"]
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "pf-solution-meta",
								children: [/* @__PURE__ */ jsxs("span", {
									className: `pf-verdict-badge ${qz.completed ? "is-accepted" : "is-partial"}`,
									children: [
										"Score ",
										qz.correct,
										"/8"
									]
								}), /* @__PURE__ */ jsx(ArrowRight, {
									size: 14,
									strokeWidth: 2.4
								})]
							})]
						}), qz.commandAnswers.length > 0 && /* @__PURE__ */ jsx("div", {
							className: "pf-solution-body",
							children: /* @__PURE__ */ jsx("div", {
								className: "pf-solution-terminal",
								children: qz.commandAnswers.map((ca, i) => /* @__PURE__ */ jsxs("div", {
									className: "pf-sol-cmd-row",
									children: [/* @__PURE__ */ jsxs("code", {
										className: "pf-sol-cmd",
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "pf-sol-prompt",
												children: "$"
											}),
											" ",
											ca.cmd
										]
									}), /* @__PURE__ */ jsx("span", {
										className: `pf-sol-mini-verdict ${ca.isCorrect ? "is-ok" : "is-err"}`,
										children: ca.isCorrect ? "✓ Correct" : "✗ Wrong"
									})]
								}, i))
							})
						})]
					}, `qz-${qz.slug}`))]
				})]
			}),
			isOwner && /* @__PURE__ */ jsx(AvatarCropModal, {
				open: cropOpen,
				onClose: () => setCropOpen(false),
				initialImage: avatarUrl
			})
		]
	});
}
// src/pages/profile/[username].astro
var _username__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Username,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Username = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Username;
	const { username } = Astro.params;
	const db = getDb(Astro.locals);
	const publicData = db && username ? await getPublicProfileByUsername(db, username) : null;
	if (!publicData) return Astro.redirect("/404");
	const topics = ALL_TOPICS.map((t) => ({
		number: t.number,
		slug: t.slug,
		title: t.title
	}));
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `${publicData.profile.username} · Profile`,
		"description": `GitArena public profile for ${publicData.profile.username} — course progress, GitLabs challenges, and rank.`
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ProfileDashboard", ProfileDashboard, {
		"client:load": true,
		"topics": topics,
		"publicData": publicData,
		"client:component-hydration": "load",
		"client:component-path": "D:/gitCamp/src/components/ProfileDashboard.jsx",
		"client:component-export": "default"
	})}` })}`;
}, "D:/gitCamp/src/pages/profile/[username].astro", void 0);
var $$file = "D:/gitCamp/src/pages/profile/[username].astro";
var $$url = "/profile/[username]";
// \0virtual:astro:page:src/pages/profile/[username]@_@astro
var page = () => _username__exports;
export { page };
