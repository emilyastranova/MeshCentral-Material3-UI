/*
 * Material 3 theme pack for MeshCentral: small DOM touches CSS can't do alone.
 *  - Navigation rail: wrap each icon in an M3 indicator pill and add a label.
 *  - Top app bar: an app mark in the rail column, in front of the title.
 * Everything here is cosmetic; if it fails, the page still works with theme.css.
 */
(function () {
	'use strict';

	var RAIL_LABELS = {
		LeftMenuMyDevices: 'Devices',
		LeftMenuMyAccount: 'Account',
		LeftMenuMyEvents: 'Events',
		LeftMenuMyFiles: 'Files',
		LeftMenuMyUsers: 'Users',
		LeftMenuMyServer: 'Server',
		LeftMenuMyPlugins: 'Plugins',
		LeftMenuMyRecordings: 'Recordings'
	};

	// Desktop-and-cursor mark, drawn in currentColor.
	var APP_MARK =
		'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
		'<path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6v2h3v2H7v-2h3v-2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v9h16V6z"/>' +
		'<path d="M10 7.5l5.5 3.6-2.4.5 1.3 2.6-1.1.6-1.3-2.6-1.9 1.6z"/></svg>';

	function labelFor(link) {
		if (RAIL_LABELS[link.id]) return RAIL_LABELS[link.id];
		var t = link.getAttribute('title') || link.getAttribute('aria-label') || '';
		return t || link.id.replace(/^LeftMenu(My)?/, '');
	}

	function decorateRail() {
		var links = document.querySelectorAll('#page_leftbar .nav-link');
		for (var i = 0; i < links.length; i++) {
			var link = links[i];
			if (link.querySelector('.m3-pill')) continue;
			var pill = document.createElement('span');
			pill.className = 'm3-pill';
			while (link.firstChild) pill.appendChild(link.firstChild);
			link.appendChild(pill);
			var label = document.createElement('span');
			label.className = 'm3-label';
			label.textContent = labelFor(link);
			link.appendChild(label);
			if (!link.getAttribute('aria-label')) link.setAttribute('aria-label', label.textContent);
		}
	}

	function decorateAppBar() {
		var left = document.querySelector('#masthead .masthead-left');
		if (!left || left.querySelector('.m3-appmark')) return;
		var mark = document.createElement('div');
		mark.className = 'm3-appmark';
		mark.innerHTML = '<span>' + APP_MARK + '</span>';
		left.insertBefore(mark, left.firstChild);
	}

	// ---- Sign-in page (login2) ---------------------------------------------

	var SSO_LABELS = {
		'auth-oidc-google': 'Sign in with Google',
		'auth-google': 'Sign in with Google',
		'auth-oidc-azure': 'Sign in with Microsoft',
		'auth-azure': 'Sign in with Microsoft',
		'auth-github': 'Sign in with GitHub',
		'auth-twitter': 'Sign in with Twitter',
		'auth-jumpcloud': 'Sign in with JumpCloud',
		'auth-intel': 'Sign in with Intel',
		'auth-saml': 'Sign in with SAML',
		'auth-oidc': 'Sign in with single sign-on'
	};

	// login2 has no day/night logic, so follow the OS like the main UI does.
	function followSystemTheme() {
		if (!window.matchMedia) return;
		var mq = window.matchMedia('(prefers-color-scheme: dark)');
		var apply = function () { document.documentElement.setAttribute('data-bs-theme', mq.matches ? 'dark' : 'light'); };
		apply();
		if (mq.addEventListener) mq.addEventListener('change', apply);
	}

	function decorateLogin() {
		var cell = document.getElementById('logincell');
		if (!cell) return;

		// Take the title text from the old banner, then hide it.
		var title = document.title.replace(/ - Login$/, '');
		var subtitle = '';
		var banner = null;
		for (var i = 0; i < cell.children.length; i++) {
			var c = cell.children[i];
			if (c.tagName === 'DIV' && !/panel$/.test(c.id) && c.querySelector('sup')) { banner = c; break; }
		}
		if (banner) {
			var sup = banner.querySelector('sup');
			subtitle = sup ? sup.textContent.trim() : '';
			title = banner.textContent.replace(subtitle, '').trim() || title;
			banner.classList.add('m3-login-oldtitle');
		}

		var panels = cell.querySelectorAll('[id$="panel"]');
		for (var p = 0; p < panels.length; p++) {
			if (panels[p].querySelector('.m3-login-head')) continue;
			var head = document.createElement('div');
			head.className = 'm3-login-head';
			head.innerHTML = '<div class="m3-appmark"><span>' + APP_MARK + '</span></div><div><h1></h1><p></p></div>';
			head.querySelector('h1').textContent = title;
			head.querySelector('p').textContent = subtitle;
			panels[p].insertBefore(head, panels[p].firstChild);
		}

		// Give SSO buttons a text label next to their icon.
		var links = document.querySelectorAll('#authStrategies a[id^="auth-"]');
		for (var l = 0; l < links.length; l++) {
			var a = links[l];
			if (a.querySelector('.m3-sso-label')) continue;
			var span = document.createElement('span');
			span.className = 'm3-sso-label';
			span.textContent = SSO_LABELS[a.id] || a.getAttribute('title') || 'Single sign-on';
			a.appendChild(span);
			var img = a.querySelector('img');
			if (img) img.removeAttribute('title');
		}

		// "or" divider text
		var strategies = document.getElementById('authStrategies');
		if (strategies && strategies.children.length > 1) {
			var lead = strategies.querySelector(':scope > div');
			if (lead) lead.textContent = 'or';
		}

		var userpass = document.getElementById('loginuserpassdiv');
		var ssoOnly = userpass && userpass.style.display === 'none' && strategies && strategies.style.display !== 'none';
		document.body.classList.toggle('m3-sso-only', !!ssoOnly);
	}

	function run() {
		try { decorateRail(); } catch (e) { /* cosmetic only */ }
		try { decorateAppBar(); } catch (e) { /* cosmetic only */ }
		try { decorateLogin(); } catch (e) { /* cosmetic only */ }
	}

	if (document.body && document.body.classList.contains('login')) followSystemTheme();
	else document.addEventListener('DOMContentLoaded', function () {
		if (document.body.classList.contains('login')) followSystemTheme();
	});

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
	else run();
	window.addEventListener('load', run);
})();
