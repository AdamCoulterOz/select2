/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18npt = factory());
})(this, (function () { 'use strict';

  // European Portuguese
    var pt = {
      errorLoading: function () {
        return 'Os resultados não puderam ser carregados.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Por favor apague ' + overChars + ' ';

        message += overChars != 1 ? 'caracteres' : 'caractere';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Introduza ' + remainingChars + ' ou mais caracteres';

        return message;
      },
      loadingMore: function () {
        return 'A carregar mais resultados…';
      },
      maximumSelected: function (args) {
        var message = 'Apenas pode seleccionar ' + args.maximum + ' ';

        message += args.maximum != 1 ? 'itens' : 'item';

        return message;
      },
      noResults: function () {
        return 'Sem resultados';
      },
      searching: function () {
        return 'A procurar…';
      },
      removeAllItems: function () {
        return 'Remover todos os itens';
      }
    };

  return pt;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
