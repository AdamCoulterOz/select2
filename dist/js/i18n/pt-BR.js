/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nptBR = factory());
})(this, (function () { 'use strict';

  // Brazilian Portuguese
    var ptBR = {
      errorLoading: function () {
        return 'Os resultados não puderam ser carregados.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Apague ' + overChars + ' caracter';

        if (overChars != 1) {
          message += 'es';
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Digite ' + remainingChars + ' ou mais caracteres';

        return message;
      },
      loadingMore: function () {
        return 'Carregando mais resultados…';
      },
      maximumSelected: function (args) {
        var message = 'Você só pode selecionar ' + args.maximum + ' ite';

        if (args.maximum == 1) {
          message += 'm';
        } else {
          message += 'ns';
        }

        return message;
      },
      noResults: function () {
        return 'Nenhum resultado encontrado';
      },
      searching: function () {
        return 'Buscando…';
      },
      removeAllItems: function () {
        return 'Remover todos os itens';
      }
    };

  return ptBR;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
