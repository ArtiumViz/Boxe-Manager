(function() {
  return {
    init: function(comp, context) {
      console.log("Initialize Composition script " + comp.name);

      /****************************************************************************/
      // Inizializza data stream (metodo corretto per Singular.live)
      let currentMatchData = null;
      
      // Inizializza data stream usando l'API ufficiale di Singular.live
      let dataStream = null;
      try {
        // Usa l'API ufficiale di Singular.live per i data stream
        if (typeof context !== 'undefined' && context.utils && typeof context.utils.createDataStream === 'function') {
          // ⚠️ IMPORTANTE: Sostituisci con il token del tuo data stream
          const DATA_STREAM_TOKEN = 'YOUR_DATA_STREAM_TOKEN'; // DA CONFIGURARE
          
          dataStream = context.utils.createDataStream(
            DATA_STREAM_TOKEN,
            (status, payload) => {
              console.log("Data stream received:", status, payload);
              if (status === "message") {
                processData(payload);
              }
            }
          );
          console.log("Data stream created:", dataStream ? "Yes" : "No");
        } else {
          console.log("Data stream API not available, using payload method");
        }
      } catch (error) {
        console.log("Data stream creation failed:", error.message);
      }

      /****************************************************************************/
      // Definisci widget references con controllo di esistenza
      const getWidget = (name) => {
        try {
          const widgets = comp.findWidget(name);
          return widgets && widgets.length > 0 ? widgets[0] : null;
        } catch (error) {
          console.warn(`Widget "${name}" not found:`, error.message);
          return null;
        }
      };

      const widgets = {
        wiText1: getWidget("Campionato"),      // Campionato
        wiText2: getWidget("Categoria"),       // Categoria
        wiText3: getWidget("pugileRedCorner"), // pugileRedCorner
        wiText4: getWidget("pugileBlueCorner"), // pugileBlueCorner
        wiText5: getWidget("VALUES_RED_age"),  // VALUES_RED_age
        wiText6: getWidget("VALUES_BLUE_age"), // VALUES_BLUE_age
        wiText7: getWidget("VALUES_RED_height"), // VALUES_RED_height
        wiText8: getWidget("VALUES_BLUE_height"), // VALUES_BLUE_height
        wiText9: getWidget("VALUES_RED_weight"), // VALUES_RED_weight
        wiText10: getWidget("VALUES_BLUE_weight"), // VALUES_BLUE_weight
        wiText11: getWidget("VALUES_RED_country"), // VALUES_RED_country
        wiText12: getWidget("VALUES_BLUE_country"), // VALUES_BLUE_country
        wiText13: getWidget("VALUES_RED_record"), // VALUES_RED_record
        wiText14: getWidget("VALUES_BLUE_record"), // VALUES_BLUE_record
        wiText15: getWidget("VALUES_RED_stance"), // VALUES_RED_stance
        wiText16: getWidget("VALUES_BLUE_stance") // VALUES_BLUE_stance
      };

      // Log dei widget trovati
      console.log("Widgets found:", Object.keys(widgets).filter(key => widgets[key] !== null));

      /****************************************************************************/
      // Funzione per aggiornare i widget con i dati del match
      const updateWidgets = function(matchData) {
        if (!matchData) {
          console.log("No match data provided");
          return;
        }

        console.log("Updating widgets with match data:", matchData);

        try {
          // Aggiorna informazioni match
          if (widgets.wiText1 && typeof widgets.wiText1.setPayload === 'function') {
            widgets.wiText1.setPayload({ text: matchData.nomeCampionato || "" });
          }
          if (widgets.wiText2 && typeof widgets.wiText2.setPayload === 'function') {
            widgets.wiText2.setPayload({ text: matchData.tipoGara || "" });
          }

          // Aggiorna pugili
          if (widgets.wiText3 && typeof widgets.wiText3.setPayload === 'function') {
            widgets.wiText3.setPayload({ text: matchData.nomeRedCorner || "" });
          }
          if (widgets.wiText4 && typeof widgets.wiText4.setPayload === 'function') {
            widgets.wiText4.setPayload({ text: matchData.nomeBlueCorner || "" });
          }

          // Aggiorna statistiche Red Corner
          if (widgets.wiText5 && typeof widgets.wiText5.setPayload === 'function') {
            widgets.wiText5.setPayload({ text: matchData.etàRedCorner || "" });
          }
          if (widgets.wiText6 && typeof widgets.wiText6.setPayload === 'function') {
            widgets.wiText6.setPayload({ text: matchData.etàBlueCorner || "" });
          }
          if (widgets.wiText7 && typeof widgets.wiText7.setPayload === 'function') {
            widgets.wiText7.setPayload({ text: matchData.altezzaRedCorner || "" });
          }
          if (widgets.wiText8 && typeof widgets.wiText8.setPayload === 'function') {
            widgets.wiText8.setPayload({ text: matchData.altezzaBlueCorner || "" });
          }
          if (widgets.wiText9 && typeof widgets.wiText9.setPayload === 'function') {
            widgets.wiText9.setPayload({ text: matchData.pesoRedCorner || "" });
          }
          if (widgets.wiText10 && typeof widgets.wiText10.setPayload === 'function') {
            widgets.wiText10.setPayload({ text: matchData.pesoBlueCorner || "" });
          }
          if (widgets.wiText11 && typeof widgets.wiText11.setPayload === 'function') {
            widgets.wiText11.setPayload({ text: matchData.nazionalitaRedCorner || "" });
          }
          if (widgets.wiText12 && typeof widgets.wiText12.setPayload === 'function') {
            widgets.wiText12.setPayload({ text: matchData.nazionalitaBlueCorner || "" });
          }
          if (widgets.wiText13 && typeof widgets.wiText13.setPayload === 'function') {
            widgets.wiText13.setPayload({ text: matchData.oneLineRecordRedCorner || "" });
          }
          if (widgets.wiText14 && typeof widgets.wiText14.setPayload === 'function') {
            widgets.wiText14.setPayload({ text: matchData.oneLineRecordBlueCorner || "" });
          }
          if (widgets.wiText15 && typeof widgets.wiText15.setPayload === 'function') {
            widgets.wiText15.setPayload({ text: matchData.guardiaRedCorner || "" });
          }
          if (widgets.wiText16 && typeof widgets.wiText16.setPayload === 'function') {
            widgets.wiText16.setPayload({ text: matchData.guardiaBlueCorner || "" });
          }

          console.log("Widgets updated successfully");
        } catch (error) {
          console.error("Error updating widgets:", error);
        }
      };



      /****************************************************************************/
      // Funzione per processare i dati ricevuti dal data stream
      const processData = function(data) {
        console.log("Processing data stream data:", data);
        
        // Se i dati hanno la struttura {ts, payload} (formato data stream Singular)
        if (data.ts && data.payload) {
          console.log("Detected data stream format with timestamp and payload");
          const payload = data.payload;
          console.log("Extracted payload:", payload);
          
          // Processa il payload interno
          if (payload.Gara1 || Object.keys(payload).some(key => key.startsWith('Gara'))) {
            const matchKey = Object.keys(payload).find(key => key.startsWith('Gara'));
            if (matchKey) {
              currentMatchData = payload[matchKey];
              console.log("Using match data from data stream payload:", matchKey);
              updateWidgets(payload[matchKey]);
              return;
            }
          }
          
          // Se il payload contiene direttamente i dati del match
          if (payload.nomeRedCorner || payload.redCorner) {
            currentMatchData = payload;
            console.log("Using direct match data from data stream payload");
            updateWidgets(payload);
            return;
          }
          
          console.log("Unknown payload format:", payload);
          return;
        }
        
        // Se i dati sono un oggetto con match (formato diretto - STRUTTURA CORRETTA)
        if (data.Gara1 || Object.keys(data).some(key => key.startsWith('Gara'))) {
          // Prendi il primo match disponibile
          const matchKey = Object.keys(data).find(key => key.startsWith('Gara'));
          if (matchKey) {
            currentMatchData = data[matchKey];
            console.log("Using match data from data stream:", matchKey);
            updateWidgets(data[matchKey]);
            return;
          }
        }
        
        // Se i dati contengono un matchId, cerca il match corrispondente
        if (data.matchId && data.matches && data.matches[data.matchId]) {
          currentMatchData = data.matches[data.matchId];
          updateWidgets(currentMatchData);
          return;
        }
        
        // Se i dati sono direttamente i dati del match (formato diretto)
        if (data.nomeRedCorner || data.redCorner) {
          currentMatchData = data;
          console.log("Using direct match data from data stream");
          updateWidgets(data);
          return;
        }
        
        // Se i dati contengono un array di match, prendi il primo
        if (Array.isArray(data) && data.length > 0) {
          currentMatchData = data[0];
          console.log("Using first match from data stream array");
          updateWidgets(data[0]);
          return;
        }
        
        console.log("Unknown data stream format received:", data);
        console.log("Available keys:", Object.keys(data));
      };

      /****************************************************************************/
      // Listener per payload changes (metodo di backup se data stream non disponibile)
      comp.addListener('payload_changed', (event, msg, e) => {
        if (msg.compositionId === comp.id) {
          // Usa il metodo corretto per ottenere il payload
          const payload = comp.getPayload ? comp.getPayload() : comp.getPayload2();
          console.log("Payload changed (backup method):", payload);
          
          // Solo se non abbiamo un data stream attivo
          if (!dataStream && payload && Object.keys(payload).length > 0) {
            processData(payload);
          }
        }
        if (e && e.stopPropagation) {
          e.stopPropagation();
        }
      });

      /****************************************************************************/
      // Inizializzazione
      const payload = comp.getPayload ? comp.getPayload() : comp.getPayload2();
      console.log("Initial payload:", payload);
      
      // Processa i dati iniziali solo se non abbiamo un data stream attivo
      if (!dataStream && payload && Object.keys(payload).length > 0) {
        processData(payload);
      }

      /****************************************************************************/
    },

    close: function(comp, context) {
      console.log("Close Composition script " + comp.name);
    }
  };
})();

