// Keep these lines for a best effort IntelliSense in the editor.
/// <reference path="./../../Packages/Beckhoff.TwinCAT.HMI.Framework.14.3.431/runtimes/native1.12-tchmi/TcHmi.d.ts" />

(function (/** @type {globalThis.TcHmi} */ TcHmi) {
    var Functions;
    (function (/** @type {globalThis.TcHmi.Functions} */ Functions) {
        var HmiDatabase;
        (function (HmiDatabase) {
            function QueryParam(querySymbol, param, value, ctx) {

                var parameters = { [param]: value };
                var errorMessage;
                var errorCode;

                // Escribe en la query 
                TcHmi.Server.writeSymbolEx(
                    querySymbol,
                    parameters,
                    { timeout: 2000 },
                    function (data) {
                        if (data && data.error === TcHmi.Errors.NONE) {
                            console.log('Query SQL:', data);
                            errorCode = data.results[0]?.error;
                            console.log('Code: ', errorCode);

                            // Emite el valor filtrado a la variable interna "ResultGrid" con tipo de dato "Object"
                            TcHmi.Symbol.writeEx('%i%ResultGrid%/i%', data.results[0].value);

                        } else {
                            errorMessage = data?.details?.message;
                            errorCode = data?.details?.code;
                            console.error('Query parameter error: ', data);
                            console.error('Error :', errorMessage);
                            console.error('Code :', errorCode);
                        }

                        // escribe estado en variable interna %i%dbErrorCode%/i%
                        TcHmi.Symbol.writeEx('%i%dbErrorCode%/i%', errorCode);
	            });

            }
            HmiDatabase.QueryParam = QueryParam;
        })(HmiDatabase = Functions.HmiDatabase || (Functions.HmiDatabase = {}));
    })(Functions = TcHmi.Functions || (TcHmi.Functions = {}));
})(TcHmi);
TcHmi.Functions.registerFunctionEx('QueryParam', 'TcHmi.Functions.HmiDatabase', TcHmi.Functions.HmiDatabase.QueryParam);
