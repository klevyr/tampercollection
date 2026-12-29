// ==UserScript==
// @name         CAPP DataTables SMS
// @namespace    http://tampermonkey.net/
// @version      2026-02-13
// @description  Inject DataTables into any page table
// @author       klever@kircmedia.com
// @match        https://capp.dinersclub.com.ec:8443/app.php/canaldigital/notificaciones/sms/
// @icon         https://www.google.com/s2/favicons?sz=64&domain=dinersclub.com.ec
// @require      https://code.jquery.com/jquery-3.7.1.min.js
// @require      https://cdn.datatables.net/1.13.8/js/jquery.dataTables.min.js
// @resource     DT_CSS https://cdn.datatables.net/1.13.8/css/jquery.dataTables.min.css
// @grant        GM_getResourceText
// @grant        GM_addStyle
// @run-at       document-idle
// ==/UserScript==

(function () {
    "use strict";

    const TABLE_SELECTOR = "#response > div:nth-child(2) > table";

    let initialized = false;
    let initializing = false;

    // ==========================================
    // 1. Cargar CSS mediante Tampermonkey
    // ==========================================

    try {
        const css = GM_getResourceText("DT_CSS");

        if (css) {
            GM_addStyle(css);
            console.log("[DataTables] CSS cargado correctamente.");
        } else {
            console.warn("[DataTables] No se pudo obtener el CSS.");
        }
    } catch (error) {
        console.error("[DataTables] Error cargando CSS:", error);
    }

    // ==========================================
    // 2. Inicializar DataTables
    // ==========================================

    function initializeTable() {
        if (initialized || initializing) return;

        const table = document.querySelector(TABLE_SELECTOR);

        if (!table) return;

        const headers = table.querySelectorAll("thead th");
        const rows = table.querySelectorAll("tbody tr");

        // Esperar encabezados y registros
        if (headers.length === 0 || rows.length === 0) {
            return;
        }

        // Evitar inicialización duplicada
        if ($.fn.DataTable.isDataTable(table)) {
            initialized = true;
            observer.disconnect();
            return;
        }

        initializing = true;

        try {
            console.log("[DataTables] Tabla detectada.");

            $(table).DataTable({
                searching: true,
                paging: true,
                ordering: true,
                pageLength: 25,
                fixedColumns: true,

                language: {
                    search: "Buscar:",
                    lengthMenu: "Mostrar _MENU_ registros",
                    info: "Mostrando _START_ a _END_ de _TOTAL_ registros",
                    infoEmpty: "Sin registros",
                    zeroRecords: "No se encontraron resultados",
                    paginate: {
                        first: "Primero",
                        last: "Último",
                        next: "Siguiente",
                        previous: "Anterior"
                    }
                }
            });

            initialized = true;
            observer.disconnect();

            console.log("[DataTables] Inicializado correctamente.");

        } catch (error) {
            console.error("[DataTables] Error inicializando:", error);
        } finally {
            initializing = false;
        }
    }

    // ==========================================
    // 3. Esperar carga dinámica de la tabla
    // ==========================================

    const observer = new MutationObserver(() => {
        initializeTable();
    });

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

    // Intentar inicializar inmediatamente
    initializeTable();

})();