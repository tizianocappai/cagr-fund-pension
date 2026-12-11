import * as React from 'react';
import {
	Bar,
	BarChart,
	CartesianGrid,
	Cell,
	ReferenceLine,
	ResponsiveContainer,
	Tooltip as RechartsTooltip,
	XAxis,
	YAxis,
} from 'recharts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { fmtEurRound, fmtPct1 } from '@/lib/formatters';
import { useWide } from '@/lib/useWide';
import { parseEur, parseRate } from '@/lib/parse';
import { N_SIMULAZIONI, runSimulation, type SimResult } from '@/lib/monteCarlo';
import { INK, AZZURRO, BORDO, NEBBIA, AXIS_TICK } from '@/lib/chartPalette';
import { Field } from '@/components/ui/field';

const DEFAULT_RENDIMENTO = '3,5';

/** FV of initial capital + regular annual contributions at rate r. */
function fvOfContribs(pv: number, pmt: number, n: number, r: number): number {
	if (Math.abs(r) < 1e-10) return pv + pmt * n;
	const g = Math.pow(1 + r, n);
	return pv * g + pmt * (g - 1) / r;
}

/** Implied annual CAGR (bisection) for a given final value. Returns null if unsolvable. */
function impliedCAGR(pv: number, pmt: number, n: number, fv: number): number | null {
	if (fv <= 0 || n <= 0) return null;
	let lo = -0.5, hi = 5.0;
	for (let i = 0; i < 120; i++) {
		const mid = (lo + hi) / 2;
		const diff = fvOfContribs(pv, pmt, n, mid) - fv;
		if (Math.abs(diff) < 0.5) return mid;
		if (diff > 0) hi = mid; else lo = mid;
	}
	return (lo + hi) / 2;
}
const DEFAULT_VOLATILITA = '11';

// ── Colori dei grafici (palette del mondo) ─────────────────────────────────────


// ── Histogram tooltip ─────────────────────────────────────────────────────────

function HistoTooltip({
	active,
	payload,
}: {
	active?: boolean;
	payload?: { payload: SimResult['histogram'][number] }[];
}) {
	if (!active || !payload?.length) return null;
	const d = payload[0].payload;
	return (
		<div className='px-field px-2 py-1 text-sm min-w-36'>
			<p className='font-bold'>{d.label}</p>
			<p>{d.count} simulazioni</p>
		</div>
	);
}

// ── Elementi del mondo ────────────────────────────────────────────────────────

const pct1 = fmtPct1;

// ── Main component ────────────────────────────────────────────────────────────

export function MonteCarlo() {
	const [etaInput, setEtaInput] = React.useState('35');
	const [pensInput, setPensInput] = React.useState('67');
	const [patrimInput, setPatrimInput] = React.useState('10.000');
	const [versInput, setVersInput] = React.useState('300');
	const [frequenza, setFrequenza] = React.useState<'mensile' | 'annuale'>('mensile');
	const [rendimentoInput, setRendimentoInput] = React.useState(DEFAULT_RENDIMENTO);
	const [volatilitaInput, setVolatilitaInput] = React.useState(DEFAULT_VOLATILITA);
	const [obiettivoInput, setObiettivoInput] = React.useState('');

	const eta = Math.min(64, Math.max(18, parseInt(etaInput) || 35));
	const pensionamento = Math.min(75, Math.max(eta + 1, parseInt(pensInput) || 67));
	const years = Math.min(30, Math.max(1, pensionamento - eta));
	const initialCap = parseEur(patrimInput);
	const versamento = parseEur(versInput);
	const annualContrib = frequenza === 'mensile' ? versamento * 12 : versamento;
	const rendimento = parseRate(rendimentoInput);
	const volatilita = parseRate(volatilitaInput);
	const obiettivo = parseEur(obiettivoInput);

	const wide = useWide();
	const [sim, setSim] = React.useState<SimResult | null>(null);
	const [loading, setLoading] = React.useState(false);

	const valid = (initialCap > 0 || annualContrib > 0) && years > 0 && obiettivo > 0;

	function simulate() {
		if (!valid) return;
		setLoading(true);
		setTimeout(() => {
			setSim(runSimulation(initialCap, annualContrib, years, rendimento, volatilita, obiettivo));
			setLoading(false);
		}, 0);
	}

	const scenari = sim
		? ([
				{ label: 'Pessimista (P10°)', value: sim.p10, tone: '' },
				{ label: 'Mediano (P50°)', value: sim.p50, tone: '' },
				{ label: 'Ottimista (P90°)', value: sim.p90, tone: '' },
			] as const)
		: [];

	const targetIdx = sim ? sim.histogram.findIndex((b) => b.aboveTarget) : -1;

	return (
		<div className='flex flex-col'>
			{/* Parametri del modello */}
			<div className='max-w-[65ch] text-sm leading-relaxed text-muted-foreground flex flex-col gap-2'>
				<p>
					<strong className='text-foreground'>Parametri del modello.</strong>{' '}
					I valori sono espressi in termini <strong className='text-foreground'>reali</strong>,
					già al netto dell'inflazione. I default riflettono un fondo
					pensione bilanciato europeo tipico (rendimento reale ~3,5%,
					volatilità ~11%), in linea con i dati storici di lungo
					periodo. Fonte:{' '}
					<a href='https://www.covip.it/per-gli-operatori/fondi-pensione/costi-e-rendimenti-dei-fondi-pensione/elenco-dei-rendimenti' target='_blank' rel='noopener noreferrer'>
						COVIP — Rendimenti dei fondi pensione
					</a>
					{'; '}
					<a href='https://www.credit-suisse.com/about-us/en/reports-research/global-investment-returns-yearbook.html' target='_blank' rel='noopener noreferrer'>
						Dimson-Marsh-Staunton, Global Investment Returns Yearbook
					</a>
					. Puoi modificare i parametri per rispecchiare il tuo comparto.
				</p>
				<p>I rendimenti passati non garantiscono quelli futuri.</p>
			</div>

			{/* Inputs */}
			<div className='mt-6 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 max-w-3xl'>
				<Field id='mc-rendimento' label='Rendimento reale atteso (%)'>
					<Input
						id='mc-rendimento'
						value={rendimentoInput}
						onChange={(e) => setRendimentoInput(e.target.value)}
						inputMode='decimal'
						placeholder={DEFAULT_RENDIMENTO}
					/>
				</Field>
				<Field id='mc-volatilita' label='Volatilità — std dev (%)'>
					<Input
						id='mc-volatilita'
						value={volatilitaInput}
						onChange={(e) => setVolatilitaInput(e.target.value)}
						inputMode='decimal'
						placeholder={DEFAULT_VOLATILITA}
					/>
				</Field>
				<div className='hidden sm:block' aria-hidden='true' />
				<Field id='mc-eta' label='Età attuale'>
					<Input
						id='mc-eta'
						type='number'
						min={18}
						max={64}
						value={etaInput}
						onChange={(e) => setEtaInput(e.target.value)}
					/>
				</Field>
				<Field id='mc-pens' label='Età pensionamento'>
					<Input
						id='mc-pens'
						type='number'
						min={eta + 1}
						max={75}
						value={pensInput}
						onChange={(e) => setPensInput(e.target.value)}
					/>
				</Field>
				<div className='col-span-2 sm:col-span-1'>
					<label htmlFor='mc-anni' className='block font-bold mb-1.5'>Orizzonte temporale</label>
					<output
						id='mc-anni'
						htmlFor='mc-eta mc-pens'
						aria-live='polite'
						className='flex h-11 items-center text-xl font-bold'
					>
						{years} anni
					</output>
				</div>
				<Field id='mc-patrim' label='Patrimonio iniziale (€)'>
					<Input
						id='mc-patrim'
						value={patrimInput}
						onChange={(e) => setPatrimInput(e.target.value)}
						inputMode='decimal'
						placeholder='10.000'
					/>
				</Field>
				<Field id='mc-vers' label='Versamento (€)'>
					<Input
						id='mc-vers'
						value={versInput}
						onChange={(e) => setVersInput(e.target.value)}
						inputMode='decimal'
						placeholder='300'
					/>
				</Field>
				<Field id='mc-freq' label='Frequenza' className='col-span-2 sm:col-span-1'>
					<div className='relative'>
						<select
							id='mc-freq'
							value={frequenza}
							onChange={(e) => setFrequenza(e.target.value as 'mensile' | 'annuale')}
							className='px-field h-11 w-full appearance-none cursor-pointer pl-2 pr-8 text-base'
						>
							<option value='mensile'>Mensile</option>
							<option value='annuale'>Annuale</option>
						</select>
						{/* Pixel ▼, 7×4 on the 3px grid's half step */}
						<svg
							viewBox='0 0 7 4'
							width='14'
							height='8'
							shapeRendering='crispEdges'
							aria-hidden='true'
							className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 fill-current'
						>
							<rect x='0' y='0' width='7' height='1' />
							<rect x='1' y='1' width='5' height='1' />
							<rect x='2' y='2' width='3' height='1' />
							<rect x='3' y='3' width='1' height='1' />
						</svg>
					</div>
				</Field>
			</div>

			{/* Target capital */}
			<Field
				id='mc-obiettivo'
				label='Capitale obiettivo (€)'
				hint='Il capitale che vuoi raggiungere al pensionamento. La simulazione calcola la probabilità di superarlo.'
				className='mt-5 max-w-sm'
			>
				<Input
					id='mc-obiettivo'
					value={obiettivoInput}
					onChange={(e) => setObiettivoInput(e.target.value)}
					inputMode='decimal'
					placeholder='es. 300.000'
					aria-describedby='mc-obiettivo-hint'
				/>
			</Field>

			<div className='mt-6'>
				<Button
					onClick={simulate}
					disabled={!valid || loading}
					aria-describedby={!valid ? 'mc-invalid' : undefined}
				>
					{loading ? 'Simulazione in corso…' : 'Avvia simulazione'}
				</Button>
				{!valid && (
					<p id='mc-invalid' className='mt-2 text-sm text-muted-foreground'>
						Inserisci almeno un versamento o un patrimonio iniziale, e un capitale obiettivo.
					</p>
				)}
			</div>

			{valid && sim && (
				<div className='mt-10 flex flex-col gap-10'>
					{/* Probabilità + parametri */}
					<div className='px-panel px-4 py-4 sm:px-6 sm:py-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-10'>
						<div>
							<h3 className='font-bold'>Probabilità di successo</h3>
							<p className='mt-1 text-display leading-tight font-bold'>
								{pct1(sim.successRate / 100)}
							</p>
							<p className='mt-1 text-sm text-muted-foreground'>
								su {N_SIMULAZIONI.toLocaleString('it-IT')} simulazioni — obiettivo{' '}
								<span className='font-bold text-foreground'>{fmtEurRound.format(sim.target)}</span>
							</p>
							<p className='mt-3 text-sm text-muted-foreground'>
								Percentuale di simulazioni in cui il capitale finale supera il tuo capitale
								obiettivo. Sopra il 70% è considerato solido; tra 40–70% accettabile; sotto il
								40% richiede attenzione.
							</p>
						</div>
						<div>
							<h3 className='font-bold'>Parametri simulazione</h3>
							<dl className='mt-2 grid grid-cols-[1fr_auto] text-sm'>
								{(
									[
										['Orizzonte temporale', `${years} anni (${eta} → ${pensionamento} anni)`],
										['Versamento annuale totale', fmtEurRound.format(annualContrib)],
										['Totale contributi previsti', fmtEurRound.format(sim.totalVersato)],
										['Capitale obiettivo', fmtEurRound.format(sim.target)],
									] as const
								).map(([k, v], i) => (
									<React.Fragment key={k}>
										<dt className={cn('py-2 pr-4 text-muted-foreground', i > 0 && 'border-t border-border')}>{k}</dt>
										<dd className={cn('py-2 text-right font-bold', i > 0 && 'border-t border-border')}>{v}</dd>
									</React.Fragment>
								))}
							</dl>
						</div>
					</div>

					{/* Scenario table */}
					<div>
						<h3 className='text-xl font-bold'>Scenari</h3>
						<p className='mt-1 text-sm text-muted-foreground max-w-[65ch]'>
							<strong className='text-foreground'>Cosa sono i percentili?</strong>{' '}
							Un percentile indica la percentuale di simulazioni che si trovano al di sotto di
							quel valore. Il 10° percentile significa che il 90% delle simulazioni ha ottenuto un
							risultato migliore — è lo scenario peggiore realistico.
						</p>
						<div className='px-panel mt-4 px-3 py-3 sm:px-4'>
							{/* One table; below 640px each row stacks into label/value pairs. */}
							<table className='w-full text-sm border-collapse max-sm:block'>
								<thead className='max-sm:sr-only'>
									<tr>
										<th scope='col' className='px-3 py-2 text-left font-bold'>Scenario</th>
										<th scope='col' className='px-3 py-2 text-right font-bold'>Capitale finale</th>
										<th scope='col' className='px-3 py-2 text-right font-bold'>Contributi versati</th>
										<th scope='col' className='px-3 py-2 text-right font-bold'>Rendimento generato</th>
										<th scope='col' className='px-3 py-2 text-right font-bold'>Tasso annuo equivalente</th>
									</tr>
								</thead>
								<tbody className='max-sm:flex max-sm:flex-col max-sm:gap-5'>
									{scenari.map((s) => {
										const cagr = impliedCAGR(initialCap, annualContrib, years, s.value);
										const gain = s.value - sim.totalVersato;
										const cell =
											'sm:px-3 sm:py-2.5 sm:text-right max-sm:flex max-sm:justify-between max-sm:gap-4 max-sm:py-0.5 max-sm:before:text-muted-foreground max-sm:before:text-sm max-sm:before:font-normal max-sm:before:content-[attr(data-label)]';
										return (
											<tr key={s.label} className='sm:border-t sm:border-border max-sm:block'>
												<th scope='row' className={cn('px-0 sm:px-3 py-0 sm:py-2.5 text-left font-bold max-sm:block max-sm:pb-1 max-sm:text-base', s.tone)}>
													{s.label}
												</th>
												<td data-label='Capitale finale' className={cn(cell, 'font-bold text-base')}>
													{fmtEurRound.format(s.value)}
												</td>
												<td data-label='Contributi versati' className={cn(cell, 'text-muted-foreground')}>
													{fmtEurRound.format(sim.totalVersato)}
												</td>
												<td data-label='Rendimento generato' className={cn(cell, gain < 0 && 'text-destructive')}>
													{gain >= 0 ? '+' : ''}
													{fmtEurRound.format(gain)}
												</td>
												<td data-label='Tasso annuo equivalente' className={cn(cell, 'font-bold', cagr !== null && cagr < 0 && 'text-destructive')}>
													{cagr !== null ? pct1(cagr) : '—'}
												</td>
											</tr>
										);
									})}
								</tbody>
							</table>
						</div>
					</div>

					{/* Histogram */}
					<div>
						<h3 className='text-xl font-bold'>Distribuzione del capitale finale</h3>
						<p className='mt-1 text-sm text-muted-foreground max-w-[65ch]'>
							Ogni barra mostra quante simulazioni hanno prodotto un capitale finale in
							quell'intervallo. Le barre <strong className='text-foreground'>grigie</strong> sono
							sotto l'obiettivo, quelle <strong className='text-primary'>blu</strong> lo superano.
							La linea tratteggiata segna l'obiettivo ({fmtEurRound.format(sim.target)}).
						</p>
						<div
							className='px-panel mt-4 px-2 py-4 sm:px-4'
							role='img'
							aria-label='Istogramma: distribuzione del capitale finale nelle simulazioni Monte Carlo'
						>
							<ResponsiveContainer width='100%' height={260}>
								<BarChart
									data={sim.histogram}
									margin={{ top: 20, right: 8, bottom: 0, left: 0 }}
									barCategoryGap='8%'
								>
									<CartesianGrid stroke={NEBBIA} vertical={false} />
									<XAxis
										dataKey='label'
										tick={AXIS_TICK}
										axisLine={false}
										tickLine={false}
										interval={wide ? 4 : 7}
									/>
									<YAxis
										tickFormatter={(v) => `${v}`}
										tick={AXIS_TICK}
										axisLine={false}
										tickLine={false}
										width={40}
									/>
									<RechartsTooltip
										content={<HistoTooltip />}
										cursor={{ fill: NEBBIA, fillOpacity: 0.5 }}
									/>
									{targetIdx > 0 && (
										<ReferenceLine
											x={sim.histogram[targetIdx].label}
											stroke={INK}
											strokeDasharray='4 2'
											strokeWidth={2}
											label={{
												value: 'Obiettivo',
												position: 'top',
												fontSize: 12,
												fill: INK,
											}}
										/>
									)}
									<Bar dataKey='count' radius={0} maxBarSize={32} isAnimationActive={false}>
										{sim.histogram.map((b, i) => (
											<Cell key={i} fill={b.aboveTarget ? AZZURRO : BORDO} />
										))}
									</Bar>
								</BarChart>
							</ResponsiveContainer>
						</div>
					</div>

					{/* Disclaimer */}
					<p className='text-sm text-muted-foreground max-w-[65ch] leading-relaxed'>
						<strong className='text-foreground'>
							La simulazione Monte Carlo è uno strumento statistico a scopo educativo.
						</strong>{' '}
						I risultati dipendono dalle ipotesi di rendimento e volatilità e non costituiscono
						previsioni né consulenza finanziaria. Le performance future possono differire
						significativamente da quelle simulate.
					</p>
				</div>
			)}
		</div>
	);
}
