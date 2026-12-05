import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { c as renderComponent, g as maybeRenderHead, h as renderTemplate } from "./jsx-runtime_D__lTzAx.mjs";
import { t as createAstro } from "./compiler_Dgyz3ZRF.mjs";
import { t as $$BaseLayout, y as createComponent } from "./BaseLayout_C0KJIzNX.mjs";
import { useEffect, useState } from "react";
import { Check, Lock, RefreshCw, ShieldCheck, Trash2, X } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
import { l as getDb } from "./auth_DlTvoy63.mjs";
import { r as getAdminPasswordHash } from "./opinions_D942HfyS.mjs";
// src/components/OpinionAdminPanel.jsx
function OpinionAdminPanel({ initialHasPassword = true }) {
	const [hasPassword, setHasPassword] = useState(initialHasPassword);
	const [unlocked, setUnlocked] = useState(false);
	const [password, setPassword] = useState("");
	const [opinions, setOpinions] = useState([]);
	const [tab, setTab] = useState("pending");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	async function checkStatus(savedPw = "") {
		setLoading(true);
		setError("");
		try {
			const res = await fetch("/api/opinions/moderate", { headers: savedPw ? { "x-admin-password": savedPw } : {} });
			const data = await res.json().catch(() => ({}));
			setHasPassword(Boolean(data.hasPassword));
			if (res.ok && data.unlocked) {
				setUnlocked(true);
				setOpinions(Array.isArray(data.opinions) ? data.opinions : []);
			} else setUnlocked(false);
		} catch {
			setError("Failed to connect to moderation API.");
		} finally {
			setLoading(false);
		}
	}
	useEffect(() => {
		setHasPassword(initialHasPassword);
	}, [initialHasPassword]);
	async function handleUnlockOrSetup(e) {
		e.preventDefault();
		setError("");
		if (!password.trim()) return;
		try {
			const res = await fetch("/api/opinions/moderate", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					action: hasPassword ? "login" : "setup",
					password
				})
			});
			const data = await res.json().catch(() => ({}));
			if (!res.ok || !data.ok) setError(data.error || "Authentication failed.");
			else {
				setHasPassword(true);
				setUnlocked(true);
				setOpinions(Array.isArray(data.opinions) ? data.opinions : []);
			}
		} catch {
			setError("Network error.");
		}
	}
	async function handleAction(id, action) {
		setError("");
		try {
			const res = await fetch("/api/opinions/moderate", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					action,
					id,
					password
				})
			});
			const data = await res.json().catch(() => ({}));
			if (res.ok && data.ok) setOpinions(Array.isArray(data.opinions) ? data.opinions : []);
			else setError(data.error || "Action failed.");
		} catch {
			setError("Network error.");
		}
	}
	if (loading) return /* @__PURE__ */ jsx("div", {
		className: "brutal-card cert-gate-card",
		children: /* @__PURE__ */ jsx("p", { children: "Checking moderation vault..." })
	});
	if (!unlocked) return /* @__PURE__ */ jsxs("section", {
		className: "brutal-card cert-gate-card",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "cert-gate-icon",
				children: hasPassword ? /* @__PURE__ */ jsx(Lock, {
					size: 28,
					strokeWidth: 2.5
				}) : /* @__PURE__ */ jsx(ShieldCheck, {
					size: 28,
					strokeWidth: 2.5
				})
			}),
			/* @__PURE__ */ jsx("h1", { children: hasPassword ? "Opinions Moderation Vault" : "Initialize Admin Password" }),
			/* @__PURE__ */ jsx("p", {
				className: "cert-gate-desc",
				children: hasPassword ? "Enter your D1 moderation password to review and approve user opinions." : "First-time setup: choose a secret password. It will be hashed and stored directly in Cloudflare D1."
			}),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: handleUnlockOrSetup,
				style: {
					width: "100%",
					display: "grid",
					gap: "0.75rem"
				},
				children: [
					/* @__PURE__ */ jsx("input", {
						type: "password",
						className: "cert-claim-input",
						placeholder: hasPassword ? "Enter moderation password..." : "Create secret password (min 4 chars)...",
						value: password,
						onChange: (e) => setPassword(e.target.value),
						required: true
					}),
					error && /* @__PURE__ */ jsx("div", {
						className: "cert-claim-error",
						children: error
					}),
					/* @__PURE__ */ jsx("button", {
						type: "submit",
						className: "brutal-btn brutal-btn-primary",
						children: hasPassword ? "Unlock Dashboard" : "Save Password & Unlock"
					})
				]
			})
		]
	});
	const counts = {
		pending: opinions.filter((o) => o.status === "pending").length,
		approved: opinions.filter((o) => o.status === "approved").length,
		rejected: opinions.filter((o) => o.status === "rejected").length
	};
	const visible = opinions.filter((o) => o.status === tab);
	return /* @__PURE__ */ jsxs("div", {
		style: {
			display: "flex",
			flexDirection: "column",
			gap: "1.25rem"
		},
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "brutal-card",
				style: {
					padding: "1rem 1.25rem",
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					flexWrap: "wrap",
					gap: "0.75rem"
				},
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
					style: {
						margin: 0,
						fontSize: "1.35rem",
						fontWeight: 800
					},
					children: "Opinions Moderation"
				}), /* @__PURE__ */ jsx("p", {
					style: {
						margin: "0.2rem 0 0",
						fontSize: "0.88rem",
						color: "var(--color-muted)"
					},
					children: "Approve or reject user reviews before they appear on the Home page."
				})] }), /* @__PURE__ */ jsxs("button", {
					type: "button",
					className: "brutal-btn brutal-btn-secondary",
					onClick: () => checkStatus(password),
					children: [/* @__PURE__ */ jsx(RefreshCw, {
						size: 15,
						strokeWidth: 2.4
					}), /* @__PURE__ */ jsx("span", { children: "Refresh" })]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				style: {
					display: "flex",
					gap: "0.5rem",
					flexWrap: "wrap"
				},
				children: [
					"pending",
					"approved",
					"rejected"
				].map((key) => /* @__PURE__ */ jsxs("button", {
					type: "button",
					className: `brutal-btn ${tab === key ? "brutal-btn-primary" : ""}`,
					onClick: () => setTab(key),
					style: { textTransform: "capitalize" },
					children: [
						key,
						" (",
						counts[key],
						")"
					]
				}, key))
			}),
			error && /* @__PURE__ */ jsx("div", {
				className: "cert-claim-error",
				children: error
			}),
			visible.length === 0 ? /* @__PURE__ */ jsxs("div", {
				className: "brutal-card",
				style: {
					padding: "2rem",
					textAlign: "center",
					color: "var(--color-muted)"
				},
				children: [
					"No ",
					tab,
					" opinions right now."
				]
			}) : /* @__PURE__ */ jsx("div", {
				style: {
					display: "grid",
					gap: "0.9rem"
				},
				children: visible.map((op) => /* @__PURE__ */ jsxs("article", {
					className: "brutal-card",
					style: {
						padding: "1rem 1.2rem",
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						gap: "1rem",
						flexWrap: "wrap"
					},
					children: [/* @__PURE__ */ jsxs("div", {
						style: {
							flex: 1,
							minWidth: "240px"
						},
						children: [/* @__PURE__ */ jsxs("div", {
							style: {
								display: "flex",
								alignItems: "center",
								gap: "0.6rem",
								marginBottom: "0.45rem"
							},
							children: [
								op.authorAvatar ? /* @__PURE__ */ jsx("img", {
									src: op.authorAvatar,
									alt: "",
									className: "op-avatar"
								}) : /* @__PURE__ */ jsx("span", {
									className: "op-avatar-fallback",
									children: (op.authorName || "U")[0].toUpperCase()
								}),
								/* @__PURE__ */ jsx("strong", { children: op.authorName }),
								/* @__PURE__ */ jsx("span", {
									className: "brutal-badge",
									children: op.status.toUpperCase()
								})
							]
						}), /* @__PURE__ */ jsx("p", {
							className: "rtl-text",
							style: {
								margin: 0,
								fontSize: "0.95rem",
								lineHeight: 1.6
							},
							children: op.content
						})]
					}), /* @__PURE__ */ jsxs("div", {
						style: {
							display: "flex",
							gap: "0.45rem",
							flexWrap: "wrap"
						},
						children: [
							op.status !== "approved" && /* @__PURE__ */ jsxs("button", {
								type: "button",
								className: "brutal-btn brutal-btn-primary",
								onClick: () => handleAction(op.id, "approve"),
								children: [/* @__PURE__ */ jsx(Check, {
									size: 15,
									strokeWidth: 2.6
								}), /* @__PURE__ */ jsx("span", { children: "Accept" })]
							}),
							op.status !== "rejected" && /* @__PURE__ */ jsxs("button", {
								type: "button",
								className: "brutal-btn brutal-btn-secondary",
								onClick: () => handleAction(op.id, "reject"),
								children: [/* @__PURE__ */ jsx(X, {
									size: 15,
									strokeWidth: 2.6
								}), /* @__PURE__ */ jsx("span", { children: "Reject" })]
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								className: "brutal-btn",
								onClick: () => handleAction(op.id, "delete"),
								title: "Delete permanently",
								children: /* @__PURE__ */ jsx(Trash2, {
									size: 15,
									strokeWidth: 2.4
								})
							})
						]
					})]
				}, op.id))
			})
		]
	});
}
// src/pages/opinion/detect/accept.astro
var accept_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Accept,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Accept = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Accept;
	const db = getDb(Astro.locals);
	const hasPassword = db ? Boolean(await getAdminPasswordHash(db)) : true;
	Astro.response.headers.set("Cache-Control", "no-store");
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": "Opinion Review",
		"description": "GitArena community opinion moderation."
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main class="container cert-page-container">${renderComponent($$result, "OpinionAdminPanel", OpinionAdminPanel, {
		"client:load": true,
		"initialHasPassword": hasPassword,
		"client:component-hydration": "load",
		"client:component-path": "D:/gitCamp/src/components/OpinionAdminPanel.jsx",
		"client:component-export": "default"
	})}</main>` })}`;
}, "D:/gitCamp/src/pages/opinion/detect/accept.astro", void 0);
var $$file = "D:/gitCamp/src/pages/opinion/detect/accept.astro";
var $$url = "/opinion/detect/accept";
// \0virtual:astro:page:src/pages/opinion/detect/accept@_@astro
var page = () => accept_exports;
export { page };
