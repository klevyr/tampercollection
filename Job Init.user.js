// ==UserScript==
// @name         Job Init
// @namespace    http://tampermonkey.net/
// @version      2026-05-29
// @description  try to take over the world!
// @author       klevyr
// @match        https://srvsharepnt16:4430/sites/DinersClub/Centro_Servicios/Capacidad_Instalada_CS/Lists/lst_ing_sal/NewForm.aspx?=&IsDlg=1&IsDlg=1
// @icon         https://www.google.com/s2/favicons?sz=64&domain=undefined.srvsharepnt16
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

     /********************************************************
     * CONFIGURACION
     ********************************************************/

    // Tiempo de refresco en milisegundos
    const REFRESH_INTERVAL = 30 * 1000; // 30 segundos

    // Hora objetivo (24h)
    const TARGET_HOUR = 14;
    const TARGET_MINUTE = 30;

    // Selector del botón
    // Ejemplos:
    // "#btnEnviar"
    // ".confirm-button"
    // "button"
    const BUTTON_SELECTOR = '#btnEnviar';

    /********************************************************
     * FUNCION PARA HACER CLICK
     ********************************************************/
    function clickButton() {
        const button = document.querySelector(BUTTON_SELECTOR);

        if (button) {
            console.log('Botón encontrado, ejecutando click...');
            button.click();

            // Guardar ejecución del día
            const today = new Date().toISOString().split('T')[0];
            localStorage.setItem('lastExecution', today);

        } else {
            console.log('Botón no encontrado');
        }
    }

    /********************************************************
     * VALIDAR HORA
     ********************************************************/
    function checkTime() {
        const now = new Date();

        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();

        const today = now.toISOString().split('T')[0];
        const lastExecution = localStorage.getItem('lastExecution');

        // Evita múltiples clicks el mismo día
        if (lastExecution === today) {
            return;
        }

        if (
            currentHour === TARGET_HOUR &&
            currentMinute === TARGET_MINUTE
        ) {
            clickButton();
        }
    }

    /********************************************************
     * TIMER
     ********************************************************/

    // Revisar cada 10 segundos
    setInterval(checkTime, 10 * 1000);

    // Refrescar página
    setTimeout(() => {
        location.reload();
    }, REFRESH_INTERVAL);

})();