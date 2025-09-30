(function() {
  return {
    init: function(comp, context) {
      console.log("Initialize Composition script " + comp.name);

      /****************************************************************************/
      // Inizializza data stream (metodo corretto per Singular.live)
      let currentMatchData = null;
      
      // Ottieni il data stream se configurato (metodo corretto)
      let dataStream = null;
      try {
        // Prova diversi metodi per ottenere il data stream
        if (typeof comp.getDataStream === 'function') {
          dataStream = comp.getDataStream();
        } else if (typeof comp.dataStream !== 'undefined') {
          dataStream = comp.dataStream;
        }
        console.log("Data stream found:", dataStream ? "Yes" : "No");
      } catch (error) {
        console.log("No data stream configured, using payload method");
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
      // Funzione fallback per il sistema attuale (compatibilità)
      const setGFX = function(garaId) {
        console.log("Using fallback system for gara:", garaId);
        
        // Lookup table di fallback (mantieni la tua CompetitionsLookupTable qui se necessario)
        const CompetitionsLookupTable = {
          "Gara1": {
            "tipoGara": "Pesi Super Gallo",
            "nomeCampionato": "Titolo IBO International",
            "numeroRound": 10,
            "durataRound": "2",
            "nomeRedCorner": "Alessio Lorusso",
            "ringnameRedCorner": "",
            "recordRedCorner": "29W-5L-2D",
            "oneLineRecordRedCorner": "29-5-2 (1 KO)",
            "vittorieRedCorner": 29,
            "sconfitteRedCorner": 5,
            "pareggiRedCorner": 2,
            "koRedCorner": 10,
            "cittaRedCorner": "Milano",
            "nazionalitaRedCorner": "Italy",
            "svgRedCorner": "https://flagcdn.com/w40/it.png",
            "etàRedCorner": "30",
            "pesoRedCorner": "80,10",
            "altezzaRedCorner": "165",
            "guardiaRedCorner": "",
            "fotoRedCorner": "",
            "nomeBlueCorner": "Mattia Occhinero",
            "ringnameBlueCorner": "",
            "recordBlueCorner": "13W-2L-1D",
            "oneLineRecordBlueCorner": "13-2-1 (7 KO)",
            "vittorieBlueCorner": 13,
            "sconfitteBlueCorner": 2,
            "pareggiBlueCorner": 1,
            "koBlueCorner": 7,
            "cittaBlueCorner": "Ancona",
            "nazionalitaBlueCorner": "Italy",
            "svgBlueCorner": "https://flagcdn.com/w40/it.png",
            "etàBlueCorner": "28",
            "pesoBlueCorner": "87,00",
            "altezzaBlueCorner": "165",
            "guardiaBlueCorner": "",
            "fotoBlueCorner": ""
          }
        };

        if (CompetitionsLookupTable[garaId]) {
          const matchData = CompetitionsLookupTable[garaId];
          
          // Aggiorna widget usando la stessa logica di updateWidgets
          if (widgets.wiText1 && typeof widgets.wiText1.setPayload === 'function') widgets.wiText1.setPayload({ text: matchData.nomeCampionato || "" });
          if (widgets.wiText2 && typeof widgets.wiText2.setPayload === 'function') widgets.wiText2.setPayload({ text: matchData.tipoGara || "" });
          if (widgets.wiText3 && typeof widgets.wiText3.setPayload === 'function') widgets.wiText3.setPayload({ text: matchData.nomeRedCorner || "" });
          if (widgets.wiText4 && typeof widgets.wiText4.setPayload === 'function') widgets.wiText4.setPayload({ text: matchData.nomeBlueCorner || "" });
          if (widgets.wiText5 && typeof widgets.wiText5.setPayload === 'function') widgets.wiText5.setPayload({ text: matchData.etàRedCorner || "" });
          if (widgets.wiText6 && typeof widgets.wiText6.setPayload === 'function') widgets.wiText6.setPayload({ text: matchData.etàBlueCorner || "" });
          if (widgets.wiText7 && typeof widgets.wiText7.setPayload === 'function') widgets.wiText7.setPayload({ text: matchData.altezzaRedCorner || "" });
          if (widgets.wiText8 && typeof widgets.wiText8.setPayload === 'function') widgets.wiText8.setPayload({ text: matchData.altezzaBlueCorner || "" });
          if (widgets.wiText9 && typeof widgets.wiText9.setPayload === 'function') widgets.wiText9.setPayload({ text: matchData.pesoRedCorner || "" });
          if (widgets.wiText10 && typeof widgets.wiText10.setPayload === 'function') widgets.wiText10.setPayload({ text: matchData.pesoBlueCorner || "" });
          if (widgets.wiText11 && typeof widgets.wiText11.setPayload === 'function') widgets.wiText11.setPayload({ text: matchData.nazionalitaRedCorner || "" });
          if (widgets.wiText12 && typeof widgets.wiText12.setPayload === 'function') widgets.wiText12.setPayload({ text: matchData.nazionalitaBlueCorner || "" });
          if (widgets.wiText13 && typeof widgets.wiText13.setPayload === 'function') widgets.wiText13.setPayload({ text: matchData.oneLineRecordRedCorner || "" });
          if (widgets.wiText14 && typeof widgets.wiText14.setPayload === 'function') widgets.wiText14.setPayload({ text: matchData.oneLineRecordBlueCorner || "" });
          if (widgets.wiText15 && typeof widgets.wiText15.setPayload === 'function') widgets.wiText15.setPayload({ text: matchData.guardiaRedCorner || "" });
          if (widgets.wiText16 && typeof widgets.wiText16.setPayload === 'function') widgets.wiText16.setPayload({ text: matchData.guardiaBlueCorner || "" });
        }
      };

      /****************************************************************************/
      // Listener per data stream (se configurato)
      if (dataStream) {
        // Prova diversi eventi per il data stream
        const events = ['data_received', 'data', 'message', 'update'];
        events.forEach(eventName => {
          try {
            if (typeof dataStream.addListener === 'function') {
              dataStream.addListener(eventName, (event, data) => {
                console.log("Data stream received:", data);
                processData(data);
              });
            } else if (typeof dataStream.addEventListener === 'function') {
              dataStream.addEventListener(eventName, (event) => {
                console.log("Data stream received:", event.data);
                processData(event.data);
              });
            }
          } catch (error) {
            // Ignora errori per eventi non supportati
          }
        });
      }

      /****************************************************************************/
      // Funzione per processare i dati ricevuti
      const processData = function(data) {
        console.log("Processing data:", data);
        
        // Se i dati sono un array con oggetti {key, value} (formato payload Singular)
        if (Array.isArray(data) && data.length > 0 && data[0].key && data[0].value) {
          console.log("Detected payload format with key-value pairs");
          
          // Cerca il valore 'Gara' per identificare il match
          const garaEntry = data.find(item => item.key === 'Gara');
          if (garaEntry && garaEntry.value) {
            console.log("Found Gara:", garaEntry.value);
            // Usa il sistema di fallback con l'ID della gara
            setGFX(garaEntry.value);
            return;
          }
        }
        
        // Se i dati contengono un matchId, cerca il match corrispondente
        if (data.matchId && data.matches && data.matches[data.matchId]) {
          currentMatchData = data.matches[data.matchId];
          updateWidgets(currentMatchData);
        }
        // Se i dati sono un oggetto con match (formato attuale - STRUTTURA CORRETTA)
        else if (data.Gara1 || Object.keys(data).some(key => key.startsWith('Gara'))) {
          // Prendi il primo match disponibile
          const matchKey = Object.keys(data).find(key => key.startsWith('Gara'));
          if (matchKey) {
            currentMatchData = data[matchKey];
            console.log("Using match data from key:", matchKey);
            updateWidgets(data[matchKey]);
          }
        }
        // Se i dati sono direttamente i dati del match (formato originale)
        else if (data.nomeRedCorner || data.redCorner) {
          currentMatchData = data;
          console.log("Using direct match data");
          updateWidgets(data);
        }
        // Se i dati contengono un array di match, prendi il primo
        else if (Array.isArray(data) && data.length > 0) {
          currentMatchData = data[0];
          console.log("Using first match from array");
          updateWidgets(data[0]);
        }
        else {
          console.log("Unknown data format received:", data);
          console.log("Available keys:", Object.keys(data));
        }
      };

      /****************************************************************************/
      // Listener per payload changes (metodo principale per ricevere dati)
      comp.addListener('payload_changed', (event, msg, e) => {
        if (msg.compositionId === comp.id) {
          // Usa il metodo corretto per ottenere il payload
          const payload = comp.getPayload ? comp.getPayload() : comp.getPayload2();
          console.log("Payload changed:", payload);
          
          // Processa i dati ricevuti dal payload
          if (payload && Object.keys(payload).length > 0) {
            processData(payload);
          }
          // Fallback al sistema originale se necessario
          else if (payload && payload["Gara"]) {
            setGFX(payload["Gara"]);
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
      
      // Processa i dati iniziali
      if (payload && Object.keys(payload).length > 0) {
        processData(payload);
      }
      // Fallback al sistema originale se necessario
      else if (payload && payload["Gara"]) {
        setGFX(payload["Gara"]);
      }

      /****************************************************************************/
    },

    close: function(comp, context) {
      console.log("Close Composition script " + comp.name);
    }
  };
})();
