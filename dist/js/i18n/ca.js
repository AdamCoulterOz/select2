/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nca = factory());
})(this, (function () { 'use strict';

  // Catalan
    var ca = {
      errorLoading: function () {
        return 'La càrrega ha fallat';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Si us plau, elimina ' + overChars + ' car';

        if (overChars == 1) {
          message += 'àcter';
        } else {
          message += 'àcters';
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Si us plau, introdueix ' + remainingChars + ' car';

        if (remainingChars == 1) {
          message += 'àcter';
        } else {
          message += 'àcters';
        }

        return message;
      },
      loadingMore: function () {
        return 'Carregant més resultats…';
      },
      maximumSelected: function (args) {
        var message = 'Només es pot seleccionar ' + args.maximum + ' element';

        if (args.maximum != 1) {
          message += 's';
        }

        return message;
      },
      noResults: function () {
        return 'No s\'han trobat resultats';
      },
      searching: function () {
        return 'Cercant…';
      },
      removeAllItems: function () {
        return 'Treu tots els elements';
      }
    };

  return ca;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
