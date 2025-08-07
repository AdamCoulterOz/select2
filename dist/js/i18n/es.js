/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nes = factory());
})(this, (function () { 'use strict';

  // Spanish
    var es = {
      errorLoading: function () {
        return 'No se pudieron cargar los resultados';
      },
      inputTooLong: function (args) {
        var remainingChars = args.input.length - args.maximum;

        var message = 'Por favor, elimine ' + remainingChars + ' car';

        if (remainingChars == 1) {
          message += 'ácter';
        } else {
          message += 'acteres';
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Por favor, introduzca ' + remainingChars + ' car';

        if (remainingChars == 1) {
          message += 'ácter';
        } else {
          message += 'acteres';
        }

        return message;
      },
      loadingMore: function () {
        return 'Cargando más resultados…';
      },
      maximumSelected: function (args) {
        var message = 'Sólo puede seleccionar ' + args.maximum + ' elemento';

        if (args.maximum != 1) {
          message += 's';
        }

        return message;
      },
      noResults: function () {
        return 'No se encontraron resultados';
      },
      searching: function () {
        return 'Buscando…';
      },
      removeAllItems: function () {
        return 'Eliminar todos los elementos';
      }
    };

  return es;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
