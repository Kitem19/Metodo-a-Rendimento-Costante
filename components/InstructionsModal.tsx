import React, { useState } from 'react';

interface InstructionsModalProps {
    onClose: () => void;
}

const InstructionsModal: React.FC<InstructionsModalProps> = ({ onClose }) => {
    const [lang, setLang] = useState('it');

    const activeLangClass = 'bg-cyan-600 text-white';
    const inactiveLangClass = 'bg-slate-700 text-slate-300 hover:bg-slate-600';

    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="instructions-title"
        >
            <div 
                className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col border border-slate-600"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="flex justify-between items-center p-4 border-b border-slate-700">
                    <h2 id="instructions-title" className="text-xl font-bold text-cyan-300">Istruzioni / Instructions</h2>
                    <button 
                        onClick={onClose} 
                        className="text-slate-400 hover:text-white text-2xl"
                        aria-label="Close instructions"
                    >
                        &times;
                    </button>
                </header>
                <div className="p-4 border-b border-slate-700">
                    <div className="flex justify-center items-center gap-2">
                        <button onClick={() => setLang('it')} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${lang === 'it' ? activeLangClass : inactiveLangClass}`}>
                            Italiano
                        </button>
                        <button onClick={() => setLang('en')} className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${lang === 'en' ? activeLangClass : inactiveLangClass}`}>
                            English
                        </button>
                    </div>
                </div>
                <div className="p-6 overflow-y-auto text-slate-300 prose prose-sm prose-invert max-w-none prose-headings:text-cyan-400 prose-strong:text-yellow-300">
                    {lang === 'it' ? <ItalianInstructions /> : <EnglishInstructions />}
                </div>
                 <footer className="p-4 border-t border-slate-700 text-right">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-lg transition-colors duration-300"
                    >
                        Chiudi
                    </button>
                </footer>
            </div>
        </div>
    );
};

const ItalianInstructions: React.FC = () => (
    <>
        <h3>Benvenuto nel Calcolatore di Progressione!</h3>
        <p>Questa guida ti aiuterà a sfruttare al massimo tutte le funzionalità del programma.</p>
        
        <h4>1. Impostazioni Principali</h4>
        <ul>
            <li><strong>Banca Iniziale:</strong> Il tuo capitale di partenza.</li>
            <li><strong>Numero totale degli eventi:</strong> Il numero di scommesse che compongono la progressione.</li>
            <li><strong>Numero minimo di eventi attesi:</strong> Il numero di scommesse che prevedi di vincere.</li>
            <li><strong>Obiettivo Utile (%):</strong> La percentuale di profitto che vuoi ottenere rispetto alla tua banca iniziale.</li>
            <li><strong>Max Drawdown (%):</strong> La massima perdita percentuale che sei disposto a subire prima di fermare la progressione (Stop Loss).</li>
        </ul>
        
        <h4>2. Metodo di Progressione</h4>
        <p>Puoi scegliere tra due diverse logiche di calcolo:</p>
        <ul>
             <li><strong>Masaniello (Metodo Additivo):</strong> L'obiettivo è vincere una <strong>cifra fissa</strong> ad ogni scommessa vinta. In caso di perdita, la puntata successiva aumenta per recuperare il passivo. È più aggressivo.
                <ul>
                    <li><strong>Recupero Perdite (%):</strong> Specifica per il Masaniello, definisce su quante scommesse future verrà <strong>distribuita una perdita</strong>. Esempio: <strong>50%</strong> significa che la perdita sarà recuperata nelle successive <strong>2</strong> scommesse.</li>
                </ul>
             </li>
             <li><strong>Rendimento Costante (Metodo Moltiplicativo):</strong> L'obiettivo è <strong>moltiplicare la cassa</strong> per un fattore fisso ad ogni vincita, puntando a una crescita composta. È generalmente più stabile e resiliente alle perdite.</li>
        </ul>

        <h4>3. La Tabella della Progressione</h4>
        <p>Una volta impostati i parametri, la tabella si popolerà automaticamente. Qui puoi interagire con ogni singola scommessa:</p>
        <ul>
            <li><strong>Descrizione:</strong> Clicca per dare un nome personalizzato all'evento.</li>
            <li><strong>Quota:</strong> Modifica la quota di ogni evento non ancora giocato (accetta sia <strong>virgola ,</strong> che <strong>punto .</strong>).</li>
            <li><strong>Tipo:</strong> Cambia la scommessa da BACK a LAY.</li>
            <li><strong>Modalità (Lucchetto):</strong> Clicca per cambiare il calcolo:
                <ul>
                    <li><strong>Aperto (Automatico):</strong> Il programma calcola la puntata/responsabilità per te.</li>
                    <li><strong>Chiuso (Manuale):</strong> Ti permette di inserire un importo fisso. Per <strong>BACK</strong>, modifichi la "Puntata". Per <strong>LAY</strong>, modifichi la "Responsab." (rischio).</li>
                </ul>
            </li>
            <li><strong>Esito:</strong> Imposta l'esito (Vinta/Persa). La tabella si ricalcolerà istantaneamente.</li>
            <li><strong>Azioni (Cestino):</strong> Elimina un evento dalla progressione.</li>
        </ul>

        <h4>4. Gestire la Progressione</h4>
        <ul>
            <li><strong>Ricrea Progressione:</strong> Resetta e ricalcola la tabella con i parametri attuali.</li>
            <li><strong>Aggiungi Evento:</strong> Aggiunge una nuova riga alla progressione.</li>
            <li><strong>Messaggi di Fine Progressione:</strong> Nel "Riepilogo", un messaggio ti avviserà quando la progressione termina (successo o stop loss).</li>
        </ul>
         <h4>5. Extra: Betfair Calculator</h4>
        <p>È uno strumento per calcolare rapidamente la quota BACK netta (scontando la commissione) o per invertire una quota LAY e trovare la sua controparte BACK, utile per le tue analisi.</p>
    </>
);

const EnglishInstructions: React.FC = () => (
    <>
        <h3>Welcome to the Progression Calculator!</h3>
        <p>This guide will help you make the most of all the application's features.</p>
        
        <h4>1. Main Settings</h4>
        <ul>
            <li><strong>Initial Bankroll:</strong> Your starting capital.</li>
            <li><strong>Total number of events:</strong> The number of bets in the progression.</li>
            <li><strong>Minimum number of expected events:</strong> The number of bets you expect to win.</li>
            <li><strong>Profit Target (%):</strong> The profit percentage you aim for relative to your initial bankroll.</li>
            <li><strong>Max Drawdown (%):</strong> The maximum percentage loss you'll tolerate before the progression stops (Stop Loss).</li>
        </ul>

        <h4>2. Progression Method</h4>
        <p>You can choose between two different calculation logics:</p>
        <ul>
             <li><strong>Masaniello (Additive Method):</strong> The goal is to win a <strong>fixed amount</strong> with each winning bet. If you lose, the next stake increases to recover the loss. It's more aggressive.
                <ul>
                    <li><strong>Loss Recovery (%):</strong> Specific to Masaniello, this defines over how many future bets a <strong>loss will be spread</strong>. Example: <strong>50%</strong> means the loss will be recovered over the next <strong>2</strong> bets.</li>
                </ul>
             </li>
             <li><strong>Constant Yield (Multiplicative Method):</strong> The goal is to <strong>multiply the current bankroll</strong> by a fixed factor with each win, aiming for compounded growth. It is generally more stable and resilient to losses.</li>
        </ul>

        <h4>3. The Progression Table</h4>
        <p>Once the parameters are set, the table populates automatically. Here you can interact with each bet:</p>
        <ul>
            <li><strong>Description:</strong> Click to give the event a custom name.</li>
            <li><strong>Odds:</strong> Edit the odds for any unplayed event (accepts both <strong>comma ,</strong> and <strong>dot .</strong>).</li>
            <li><strong>Type:</strong> Switch the bet between BACK and LAY.</li>
            <li><strong>Mode (Lock Icon):</strong> Click to change the calculation mode:
                <ul>
                    <li><strong>Unlocked (Auto):</strong> The app calculates the stake/liability for you.</li>
                    <li><strong>Locked (Manual):</strong> Lets you enter a fixed amount. For <strong>BACK</strong> bets, you edit the "Stake". For <strong>LAY</strong> bets, you edit the "Liability" (risk).</li>
                </ul>
            </li>
            <li><strong>Outcome:</strong> Set the outcome (Won/Lost). The table will instantly recalculate.</li>
            <li><strong>Actions (Trash Can):</strong> Delete an event from the progression.</li>
        </ul>

        <h4>4. Managing the Progression</h4>
        <ul>
            <li><strong>Recreate Progression:</strong> Resets and recalculates the table with the current parameters.</li>
            <li><strong>Add Event:</strong> Adds a new row to the progression.</li>
            <li><strong>End of Progression Messages:</strong> A message in the "Summary" panel will notify you when the progression ends (success or stop loss).</li>
        </ul>
        <h4>5. Extras: Betfair Calculator</h4>
        <p>A tool to quickly calculate the net BACK odds (after commission) or to invert LAY odds to find their BACK equivalent, useful for your analysis.</p>
    </>
);


export default InstructionsModal;
