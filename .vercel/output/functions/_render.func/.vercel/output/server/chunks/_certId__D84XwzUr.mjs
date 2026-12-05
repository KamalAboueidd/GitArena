import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { c as renderComponent, g as maybeRenderHead, h as renderTemplate } from "./jsx-runtime_D__lTzAx.mjs";
import { t as createAstro } from "./compiler_Dgyz3ZRF.mjs";
import { t as $$BaseLayout, y as createComponent } from "./BaseLayout_C0KJIzNX.mjs";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, Download } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
import { l as getDb } from "./auth_MSiIVBee.mjs";
import { i as getCertificateById } from "./certificates_CcbMg-m7.mjs";
// src/components/CertificateCard.jsx
function formatIssuedShort(timestamp) {
	const date = timestamp ? new Date(timestamp) : /* @__PURE__ */ new Date();
	return `${date.toLocaleString("en-US", {
		month: "short",
		timeZone: "UTC"
	})} ${Math.max(2027, date.getUTCFullYear())}`;
}
function formatIssuedFull(timestamp) {
	const date = timestamp ? new Date(timestamp) : /* @__PURE__ */ new Date();
	return `${date.toLocaleString("en-US", {
		month: "long",
		timeZone: "UTC"
	})} ${date.getUTCDate()}, ${Math.max(2027, date.getUTCFullYear())}`;
}
function CertificateCard({ recipientName, certId, issuedAt, verifyUrl, showActions = true }) {
	const [qrDataUrl, setQrDataUrl] = useState("");
	const [copied, setCopied] = useState(false);
	const [downloading, setDownloading] = useState(false);
	const resolvedVerifyUrl = verifyUrl || (typeof window !== "undefined" ? `${window.location.origin}/verify/${certId}` : `https://gitarena.kamaal.online/verify/${certId}`);
	const issuedShort = formatIssuedShort(issuedAt);
	const issuedFull = formatIssuedFull(issuedAt);
	useEffect(() => {
		let active = true;
		QRCode.toDataURL(resolvedVerifyUrl, {
			width: 240,
			margin: 1,
			color: {
				dark: "#1C1D1F",
				light: "#FFFFFF"
			}
		}).then((url) => {
			if (active) setQrDataUrl(url);
		}).catch(() => {});
		return () => {
			active = false;
		};
	}, [resolvedVerifyUrl]);
	const handleCopyLink = async () => {
		try {
			await navigator.clipboard.writeText(resolvedVerifyUrl);
			setCopied(true);
			setTimeout(() => setCopied(false), 2e3);
		} catch {}
	};
	const handleDownloadPng = async () => {
		if (downloading) return;
		setDownloading(true);
		try {
			if (document.fonts?.ready) await document.fonts.ready;
			const W = 2400;
			const H = 1350;
			const canvas = document.createElement("canvas");
			canvas.width = W;
			canvas.height = H;
			const ctx = canvas.getContext("2d");
			ctx.fillStyle = "#FFFFFF";
			ctx.fillRect(0, 0, W, H);
			ctx.strokeStyle = "#E5E7EB";
			ctx.lineWidth = 4;
			ctx.strokeRect(44, 44, 2312, 1262);
			const lx = 136;
			const ly = 122;
			ctx.fillStyle = "#FF5A36";
			ctx.beginPath();
			ctx.roundRect(lx, ly, 108, 108, 18);
			ctx.fill();
			ctx.strokeStyle = "#FFFFFF";
			ctx.lineWidth = 8.5;
			ctx.lineCap = "square";
			const sc = 3.25;
			ctx.beginPath();
			ctx.arc(170.5, 156.5, 3 * sc, 0, Math.PI * 2);
			ctx.stroke();
			ctx.beginPath();
			ctx.arc(209.5, 163, 3 * sc, 0, Math.PI * 2);
			ctx.stroke();
			ctx.beginPath();
			ctx.arc(170.5, 195.5, 3 * sc, 0, Math.PI * 2);
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(170.5, 166.25);
			ctx.lineTo(170.5, 185.75);
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(170.5, 185.75);
			ctx.bezierCurveTo(170.5, 172.75, 209.5, 182.5, 209.5, 172.75);
			ctx.stroke();
			ctx.fillStyle = "#1C1D1F";
			ctx.font = "800 66px \"Space Grotesk\", sans-serif";
			ctx.textAlign = "left";
			ctx.fillText("GitArena", 274, 196);
			ctx.textAlign = "right";
			ctx.font = "500 24px \"JetBrains Mono\", monospace";
			ctx.fillStyle = "#6A6F73";
			ctx.fillText(`Certificate no: ${certId}`, 2264, 152);
			ctx.fillText(`Verify at: /verify/${certId}`, 2264, 192);
			ctx.fillText(`Issued: ${issuedShort}`, 2264, 232);
			ctx.textAlign = "left";
			ctx.font = "600 26px \"Plus Jakarta Sans\", sans-serif";
			ctx.fillStyle = "#6A6F73";
			ctx.fillText("CERTIFICATE OF COMPLETION", 136, 360);
			ctx.fillStyle = "#1C1D1F";
			ctx.font = "800 84px \"Space Grotesk\", sans-serif";
			ctx.fillText("Git, GitHub & Production", 136, 468);
			ctx.fillText("Workflow Engineering", 136, 562);
			ctx.font = "500 28px \"Plus Jakarta Sans\", sans-serif";
			ctx.fillStyle = "#6A6F73";
			ctx.fillText("Completed on", 136, 636);
			const labelW = ctx.measureText("Completed on ").width;
			ctx.font = "700 28px \"Plus Jakarta Sans\", sans-serif";
			ctx.fillStyle = "#1C1D1F";
			ctx.fillText(issuedFull, 136 + labelW + 8, 636);
			ctx.font = "800 84px \"Plus Jakarta Sans\", sans-serif";
			ctx.fillStyle = "#1C1D1F";
			ctx.fillText(recipientName, 136, 845);
			ctx.font = "italic 600 64px \"Dancing Script\", cursive";
			ctx.fillStyle = "#1C1D1F";
			ctx.fillText("Kamal Abou Eid", 136, 1045);
			ctx.strokeStyle = "#D1D7DC";
			ctx.lineWidth = 3;
			ctx.beginPath();
			ctx.moveTo(136, 1072);
			ctx.lineTo(540, 1072);
			ctx.stroke();
			ctx.font = "600 25px \"Plus Jakarta Sans\", sans-serif";
			ctx.fillStyle = "#1C1D1F";
			ctx.fillText("Creator of GitArena", 136, 1122);
			ctx.font = "500 24px \"Plus Jakarta Sans\", sans-serif";
			ctx.fillStyle = "#6A6F73";
			ctx.fillText("Credential: Verified GitArena Course Graduate", 136, 1166);
			if (qrDataUrl) {
				const qrImg = new Image();
				qrImg.src = qrDataUrl;
				await new Promise((resolve) => {
					qrImg.onload = resolve;
					qrImg.onerror = resolve;
				});
				const qx = 2034;
				const qy = 928;
				ctx.fillStyle = "#FFFFFF";
				ctx.fillRect(qx, qy, 230, 230);
				ctx.strokeStyle = "#D1D7DC";
				ctx.lineWidth = 3;
				ctx.strokeRect(qx, qy, 230, 230);
				ctx.drawImage(qrImg, 2048, 942, 202, 202);
				ctx.textAlign = "center";
				ctx.font = "500 22px \"Plus Jakarta Sans\", sans-serif";
				ctx.fillStyle = "#6A6F73";
				ctx.fillText("Scan to verify", 2149, 1194);
			}
			const link = document.createElement("a");
			link.download = `GitArena-Certificate-${certId}.png`;
			link.href = canvas.toDataURL("image/png");
			link.click();
		} finally {
			setDownloading(false);
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "cert-showcase-wrap",
		children: [/* @__PURE__ */ jsx("article", {
			className: "cert-udemy-sheet",
			"aria-label": `GitArena Certificate of Completion for ${recipientName}`,
			children: /* @__PURE__ */ jsxs("div", {
				className: "cert-udemy-frame",
				children: [
					/* @__PURE__ */ jsxs("header", {
						className: "cert-udemy-header",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "cert-udemy-brand",
							children: [/* @__PURE__ */ jsx("span", {
								className: "cert-udemy-mark",
								"aria-hidden": "true",
								children: /* @__PURE__ */ jsxs("svg", {
									width: "26",
									height: "26",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2.75",
									strokeLinecap: "square",
									children: [
										/* @__PURE__ */ jsx("circle", {
											cx: "6",
											cy: "6",
											r: "3"
										}),
										/* @__PURE__ */ jsx("circle", {
											cx: "18",
											cy: "8",
											r: "3"
										}),
										/* @__PURE__ */ jsx("circle", {
											cx: "6",
											cy: "18",
											r: "3"
										}),
										/* @__PURE__ */ jsx("path", { d: "M6 9v6" }),
										/* @__PURE__ */ jsx("path", { d: "M6 15c0-4 12-1 12-4" })
									]
								})
							}), /* @__PURE__ */ jsx("span", {
								className: "cert-udemy-brand-name",
								children: "GitArena"
							})]
						}), /* @__PURE__ */ jsxs("div", {
							className: "cert-udemy-meta",
							children: [
								/* @__PURE__ */ jsxs("div", { children: ["Certificate no: ", /* @__PURE__ */ jsx("span", { children: certId })] }),
								/* @__PURE__ */ jsxs("div", { children: ["Verify at: ", /* @__PURE__ */ jsxs("span", { children: ["/verify/", certId] })] }),
								/* @__PURE__ */ jsxs("div", { children: ["Issued: ", /* @__PURE__ */ jsx("span", { children: issuedShort })] })
							]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "cert-udemy-body",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "cert-udemy-kicker",
								children: "CERTIFICATE OF COMPLETION"
							}),
							/* @__PURE__ */ jsx("h1", {
								className: "cert-udemy-title",
								children: "Git, GitHub & Production Workflow Engineering"
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "cert-udemy-date-line",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "cert-udemy-date-label",
										children: "Completed on"
									}),
									" ",
									/* @__PURE__ */ jsx("strong", {
										className: "cert-udemy-date-val",
										children: issuedFull
									})
								]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "cert-udemy-recipient",
								children: recipientName
							})
						]
					}),
					/* @__PURE__ */ jsxs("footer", {
						className: "cert-udemy-footer",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "cert-udemy-sig-block",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "cert-udemy-sig-script",
									children: "Kamal Abou Eid"
								}),
								/* @__PURE__ */ jsx("div", { className: "cert-udemy-sig-line" }),
								/* @__PURE__ */ jsx("div", {
									className: "cert-udemy-sig-name",
									children: "Creator of GitArena"
								}),
								/* @__PURE__ */ jsx("div", {
									className: "cert-udemy-credential",
									children: "Credential: Verified GitArena Course Graduate"
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "cert-udemy-qr-wrap",
							children: [qrDataUrl && /* @__PURE__ */ jsx("a", {
								href: resolvedVerifyUrl,
								className: "cert-udemy-qr-box",
								title: "Scan or click to verify certificate",
								children: /* @__PURE__ */ jsx("img", {
									src: qrDataUrl,
									alt: `QR verification code for ${certId}`
								})
							}), /* @__PURE__ */ jsx("span", {
								className: "cert-udemy-qr-caption",
								children: "Scan to verify"
							})]
						})]
					})
				]
			})
		}), showActions && /* @__PURE__ */ jsxs("div", {
			className: "cert-actions-bar no-print",
			children: [/* @__PURE__ */ jsxs("button", {
				type: "button",
				className: "brutal-btn brutal-btn-primary",
				onClick: handleDownloadPng,
				disabled: downloading,
				children: [/* @__PURE__ */ jsx(Download, {
					size: 16,
					strokeWidth: 2.5
				}), /* @__PURE__ */ jsx("span", { children: downloading ? "Downloading..." : "Download" })]
			}), /* @__PURE__ */ jsxs("button", {
				type: "button",
				className: "brutal-btn",
				onClick: handleCopyLink,
				children: [copied ? /* @__PURE__ */ jsx(Check, {
					size: 16,
					strokeWidth: 2.5
				}) : /* @__PURE__ */ jsx(Copy, {
					size: 16,
					strokeWidth: 2.5
				}), /* @__PURE__ */ jsx("span", { children: copied ? "Link Copied!" : "Copy Verify Link" })]
			})]
		})]
	});
}
// src/pages/verify/[certId].astro
var _certId__exports = /* @__PURE__ */ __exportAll({
	default: () => $$CertId,
	file: () => $$file,
	prerender: () => false,
	url: () => $$url
});
createAstro("https://astro.build");
var $$CertId = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CertId;
	const certId = String(Astro.params.certId || "").trim();
	const db = getDb(Astro.locals);
	const cert = { "GA-2027-TEST-9901": {
		certId: "GA-2027-TEST-9901",
		recipientName: "Mohamed Osama",
		issuedAt: Date.UTC(2027, 11, 4)
	} }[certId.toUpperCase()] || (db && certId ? await getCertificateById(db, certId) : null);
	const verifyUrl = Astro.url.href;
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": cert ? `Verified Certificate · ${cert.recipientName}` : "Certificate Not Found",
		"description": cert ? `Official GitArena Certificate of Mastery (${cert.certId}) awarded to ${cert.recipientName}.` : "No official GitArena certificate matched this verification ID.",
		"hideFooter": !cert,
		"hideNotesButton": !cert,
		"data-astro-cid-y7qc7g3z": true
	}, { "default": ($$result) => renderTemplate`${cert ? renderTemplate`${maybeRenderHead($$result)}<main class="container cert-page-container" data-astro-cid-y7qc7g3z><div class="cert-verify-page" data-astro-cid-y7qc7g3z><div class="cert-verify-banner no-print" data-astro-cid-y7qc7g3z><div class="cert-verify-status" data-astro-cid-y7qc7g3z><div data-astro-cid-y7qc7g3z><h1 data-astro-cid-y7qc7g3z>Verified GitArena Credential</h1><p data-astro-cid-y7qc7g3z>Awarded to <strong data-astro-cid-y7qc7g3z>${cert.recipientName}</strong> · Certificate ID${" "}<code data-astro-cid-y7qc7g3z>${cert.certId}</code></p></div></div><a href="/certificate" class="brutal-btn brutal-btn-secondary" data-astro-cid-y7qc7g3z>Get Yours</a></div>${renderComponent($$result, "CertificateCard", CertificateCard, {
		"client:load": true,
		"recipientName": cert.recipientName,
		"certId": cert.certId,
		"issuedAt": cert.issuedAt,
		"verifyUrl": verifyUrl,
		"data-astro-cid-y7qc7g3z": true,
		"client:component-hydration": "load",
		"client:component-path": "D:/gitCamp/src/components/CertificateCard.jsx",
		"client:component-export": "default"
	})}</div></main>` : renderTemplate`<section class="cert-nf-shell bg-swiss-grid" data-astro-cid-y7qc7g3z><div class="cert-nf-inner" data-astro-cid-y7qc7g3z><img src="/images/cert-not-found.jpg" alt="Developer searching for a missing certificate" class="cert-nf-img" width="360" height="270" data-astro-cid-y7qc7g3z><p class="cert-nf-code" data-astro-cid-y7qc7g3z>CERTIFICATE NOT FOUND</p><h1 class="cert-nf-title" data-astro-cid-y7qc7g3z><span class="cert-nf-accent" data-astro-cid-y7qc7g3z>Certificate Not Found.</span><span class="cert-nf-sub" data-astro-cid-y7qc7g3z>No official credential matches ID <code data-astro-cid-y7qc7g3z>${certId || "—"}</code>.</span></h1><div class="cert-nf-actions" data-astro-cid-y7qc7g3z><a href="/" class="brutal-btn brutal-btn-primary" data-astro-cid-y7qc7g3z><span data-astro-cid-y7qc7g3z>← Back to Home</span></a><a href="/certificate" class="brutal-btn" data-astro-cid-y7qc7g3z><span data-astro-cid-y7qc7g3z>Claim Certificate →</span></a></div></div></section>`}` })}`;
}, "D:/gitCamp/src/pages/verify/[certId].astro", void 0);
var $$file = "D:/gitCamp/src/pages/verify/[certId].astro";
var $$url = "/verify/[certId]";
// \0virtual:astro:page:src/pages/verify/[certId]@_@astro
var page = () => _certId__exports;
export { page };
