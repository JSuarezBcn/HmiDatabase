// Keep these lines for a best effort IntelliSense in the editor.
/// <reference path="./../../Packages/Beckhoff.TwinCAT.HMI.Framework.14.3.431/runtimes/native1.12-tchmi/TcHmi.d.ts" />

(function (/** @type {globalThis.TcHmi} */ TcHmi) {
    var Functions;
    (function (/** @type {globalThis.TcHmi.Functions} */ Functions) {
        var HmiDatabase;
        (function (HmiDatabase) {
            function QueryParam(querySymbol, param, value, ctx) {

                var parameters = { [param]: value };
                console.log(parameters);
                // Escribe en la query "SuperiorAParam" el valor del parámetro Value
                TcHmi.Server.writeSymbolEx(
                    querySymbol,
                    parameters,
                    null,
                    function (data) {
                        if (data && data.error === TcHmi.Errors.NONE) {
                            // Emite el valor filtrado a la variable interna "ResultGrid" con tipo de dato "Object"
                            TcHmi.Symbol.writeEx('%i%ResultGrid%/i%', data.results[0].value);
                            console.log('Query:', data.results[0].value);
                        } else {
                            console.error('Query parameter error:', data);
                        }
	            });

            }
            HmiDatabase.QueryParam = QueryParam;
        })(HmiDatabase = Functions.HmiDatabase || (Functions.HmiDatabase = {}));
    })(Functions = TcHmi.Functions || (TcHmi.Functions = {}));
})(TcHmi);
TcHmi.Functions.registerFunctionEx('QueryParam', 'TcHmi.Functions.HmiDatabase', TcHmi.Functions.HmiDatabase.QueryParam);
