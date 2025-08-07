/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nro = factory());
})(this, (function () { 'use strict';

  // Romanian
    var ro = {
      errorLoading: function () {
        return 'Rezultatele nu au putut fi incărcate.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Vă rugăm să ștergeți' + overChars + ' caracter';

        if (overChars !== 1) {
          message += 'e';
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Vă rugăm să introduceți ' + remainingChars +
          ' sau mai multe caractere';

        return message;
      },
      loadingMore: function () {
        return 'Se încarcă mai multe rezultate…';
      },
      maximumSelected: function (args) {
        var message = 'Aveți voie să selectați cel mult ' + args.maximum;
        message += ' element';

        if (args.maximum !== 1) {
          message += 'e';
        }

        return message;
      },
      noResults: function () {
        return 'Nu au fost găsite rezultate';
      },
      searching: function () {
        return 'Căutare…';
      },
      removeAllItems: function () {
        return 'Eliminați toate elementele';
      }
    };

  return ro;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
