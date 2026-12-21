/**
 * Avvio delle note sulle pagine di demo2026 (LU3G 21/12/2026): accesso con nome e codice, poi carica lo script
 * delle note (page-notes.js, porting di LU3G Page Notes). Lo carica il piccolo script in src/layouts/Base.astro
 * solo con ?note nell'indirizzo o per chi ha già fatto l'accesso.
 */
( function () {
	'use strict';

	var KEY = 'ot-notes';
	var SLASH = String.fromCharCode( 47 ); // "/" scritto così: tools/rebase-dist.mjs riscrive le stringhe con la sola barra
	var me = document.currentScript;
	var dir = me ? me.src.replace( /[^/]*$/, '' ) : '/notes/';
	var v = me ? ( me.src.split( 'v=' )[ 1 ] || '' ) : '';
	var base = new URL( dir, location.href ).pathname.replace( /\/notes\/$/, '' ); // '' in locale, '/demo2026' online

	function get() {
		try {
			return JSON.parse( localStorage.getItem( KEY ) || 'null' );
		} catch ( e ) {
			return null;
		}
	}
	function set( value ) {
		try {
			if ( value ) {
				localStorage.setItem( KEY, JSON.stringify( value ) );
			} else {
				localStorage.removeItem( KEY );
			}
		} catch ( e ) {}
	}
	function el( tag, attrs, text ) {
		var n = document.createElement( tag );
		Object.keys( attrs || {} ).forEach( function ( k ) {
			n.setAttribute( k, attrs[ k ] );
		} );
		if ( text ) {
			n.textContent = text;
		}
		return n;
	}
	/** Toglie ?note dall'indirizzo (lascia ?lu3g-note, che apre una nota precisa). */
	function cleanUrl() {
		var u = new URL( location.href );
		if ( u.searchParams.has( 'note' ) ) {
			u.searchParams.delete( 'note' );
			history.replaceState( null, '', u.pathname + ( u.search || '' ) + u.hash );
		}
	}

	var link = el( 'link', { rel: 'stylesheet', href: dir + 'page-notes.css?v=' + v } );
	document.head.appendChild( link );

	function start( auth ) {
		var pill = document.getElementById( 'ot-notes-open' );
		if ( pill ) {
			pill.remove(); // dopo l'accesso c'è il pulsante «Note» dello strumento
		}
		window.LU3G_PAGE_NOTES = {
			rest: dir + 'api.php?r=',
			token: auth.token,
			userName: auth.name,
			role: auth.role,
			prompt: 'team' === auth.role,
			site: 'One Team',
			home: location.origin + base + SLASH,
			base: base,
			route: function () {
				return location.pathname;
			},
			onExpired: function () {
				set( null );
				var u = new URL( location.href );
				u.searchParams.set( 'note', '' );
				setTimeout( function () {
					location.href = u.toString();
				}, 1500 );
			},
			logout: function () {
				set( null );
				try {
					localStorage.removeItem( 'lu3g-pn-on' );
				} catch ( e ) {}
				var u = new URL( location.href );
				u.searchParams.delete( 'note' );
				u.searchParams.delete( 'lu3g-note' );
				location.href = u.toString();
			}
		};
		var s = el( 'script', { src: dir + 'page-notes.js?v=' + v } );
		document.body.appendChild( s );
	}

	function login() {
		if ( document.querySelector( '.lu3g-pn-login' ) ) {
			return;
		}
		var wrap = el( 'div', { class: 'lu3g-pn-ui lu3g-pn-login', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'lu3g-pn-login-title' } );
		var form = el( 'form', { class: 'lu3g-pn-login__box' } );
		var name = el( 'input', { class: 'lu3g-pn-input', type: 'text', name: 'name', autocomplete: 'name', maxlength: '60', required: '' } );
		var code = el( 'input', { class: 'lu3g-pn-input', type: 'password', name: 'code', autocomplete: 'off', required: '' } );
		var msg = el( 'p', { class: 'lu3g-pn-hint', role: 'alert' } );
		var ok = el( 'button', { type: 'submit', class: 'lu3g-pn-btn lu3g-pn-btn--primary' }, 'Entra' );
		var no = el( 'button', { type: 'button', class: 'lu3g-pn-btn' }, 'Annulla' );
		var actions = el( 'div', { class: 'lu3g-pn-actions' } );
		var l1 = el( 'label', { class: 'lu3g-pn-login__label' }, 'Il tuo nome' );
		var l2 = el( 'label', { class: 'lu3g-pn-login__label' }, 'Codice d\u2019accesso' );
		try {
			name.value = localStorage.getItem( 'ot-notes-name' ) || '';
		} catch ( e ) {}
		l1.appendChild( name );
		l2.appendChild( code );
		actions.appendChild( ok );
		actions.appendChild( no );
		form.appendChild( el( 'p', { class: 'lu3g-pn-pop__title', id: 'lu3g-pn-login-title' }, 'Note sulle pagine' ) );
		form.appendChild( el( 'p', { class: 'lu3g-pn-menu__text' }, 'Inserisci il tuo nome e il codice ricevuto da LU3G per vedere e lasciare note su questa anteprima.' ) );
		form.appendChild( l1 );
		form.appendChild( l2 );
		form.appendChild( msg );
		form.appendChild( actions );
		wrap.appendChild( form );
		document.body.appendChild( wrap );
		( name.value ? code : name ).focus( { preventScroll: true } );

		function close() {
			wrap.remove();
			cleanUrl();
		}
		no.addEventListener( 'click', close );
		wrap.addEventListener( 'keydown', function ( e ) {
			if ( 'Escape' === e.key ) {
				close();
			}
		} );
		form.addEventListener( 'submit', function ( e ) {
			e.preventDefault();
			ok.disabled = true;
			msg.textContent = '';
			fetch( dir + 'api.php?r=login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
				body: JSON.stringify( { name: name.value, code: code.value } )
			} ).then( function ( res ) {
				return res.json().catch( function () {
					return {};
				} ).then( function ( data ) {
					if ( ! res.ok || ! data.token ) {
						throw new Error( data.message || 'Errore ' + res.status + ': riprova.' );
					}
					return data;
				} );
			} ).then( function ( data ) {
				var auth = { token: data.token, name: data.name, role: data.role };
				set( auth );
				try {
					localStorage.setItem( 'ot-notes-name', data.name );
					localStorage.setItem( 'lu3g-pn-on', '1' );
				} catch ( err ) {}
				close();
				start( auth );
			} ).catch( function ( err ) {
				ok.disabled = false;
				msg.textContent = err.message;
				code.select();
			} );
		} );
	}

	window.OT_NOTES_LOGIN = login; // il bottone fisso riapre l'accesso dopo «Annulla»

	function boot() {
		var auth = get();
		if ( auth && auth.token ) {
			cleanUrl();
			start( auth );
		} else {
			login();
		}
	}
	if ( 'loading' === document.readyState ) {
		document.addEventListener( 'DOMContentLoaded', boot );
	} else {
		boot();
	}
}() );
