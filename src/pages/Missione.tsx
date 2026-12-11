import { useMeta } from '@/lib/useMeta';
import { DialogMenu, type DialogMenuItem } from '@/components/ui/dialog-menu';

const answers: DialogMenuItem[] = [
	{
		href: '/rendimento-fondo',
		question: 'Quanto ha reso davvero il mio fondo?',
		hint: 'Rendimento fondo pensione',
	},
	{
		href: '/fp-vs-tfr',
		question: 'Mi conviene lasciare il TFR in azienda?',
		hint: 'FP vs TFR',
	},
	{
		href: '/anni-persi',
		question: 'Quanto mi è costato aspettare?',
		hint: 'Anni persi',
	},
	{
		href: '/obiettivo',
		question: 'Quanto devo mettere da parte per il mio obiettivo?',
		hint: 'Come dovrei fare?',
	},
	{
		href: '/rischio-rendimento',
		question: 'Quale comparto fa per me?',
		hint: 'Devo rischiare?',
	},
	{
		href: '/alternative',
		question: 'E se non ho un fondo pensione?',
		hint: 'E Tu Fumi?',
	},
];

const promises = [
	'Faccio i conti sul file del tuo fondo (Cometa, Fonte o Amundi SecondaPensione), non sui rendimenti dichiarati.',
	'Il file resta nel tuo browser: non lo vede nessuno, nemmeno io.',
	'Nessuno mi paga per consigliarti qualcosa. Niente consulenza, solo chiarezza.',
];


export default function Missione() {
	useMeta(
		'Missione',
		'Gennaro: strumenti gratuiti per capire il tuo fondo pensione complementare. Calcola il rendimento reale, confronta TFR vs fondo pensione, simula il capitale futuro.',
	);


	return (
		<div className='mx-auto max-w-5xl px-4 sm:px-6 pt-10 pb-16 md:pt-14'>
			<section
				aria-labelledby='saluto'
				className='grid gap-6 md:grid-cols-[13rem_1fr] md:gap-8 items-start'
			>
				<figure className='px-panel hidden md:block m-0 md:sticky md:top-6'>
					<img
						src='/gennaro-logo.png'
						alt='Gennaro, un signore anziano sorridente seduto su una panchina'
						width={596}
						height={599}
						className='block w-full h-auto'
					/>
					<figcaption className='font-pixel text-base text-center pt-1'>
						Gennaro
					</figcaption>
				</figure>

				<div className='px-window relative px-5 pt-9 pb-6 sm:px-8 sm:pb-8 md:pt-7'>
					<p className='px-panel md:hidden absolute -top-5 left-4 sm:left-7 flex items-center gap-2 px-2 py-0.5 font-pixel font-bold text-base'>
						<img
							src='/gennaro-logo.png'
							alt=''
							aria-hidden='true'
							className='size-6 object-contain'
						/>
						Gennaro
					</p>

					<h1
						id='saluto'
						className='font-pixel font-bold text-2xl sm:text-display leading-[1.25]'
					>
						Ciao, sono Gennaro.
						<span
							aria-hidden='true'
							className='caret ml-2 h-[0.8em] w-[0.45em] translate-y-[0.08em] bg-gold'
						/>
					</h1>
					<p className='mt-3 text-window-muted leading-relaxed max-w-[60ch]'>
						Ti aiuto a capire quanto rende davvero il tuo fondo
						pensione. Quasi tutti ne hanno uno, pochissimi lo sanno.
					</p>

					<ul className='mt-5 space-y-3 max-w-[60ch]'>
						{promises.map((p) => (
							<li
								key={p}
								className='flex gap-3 text-lg sm:text-xl leading-snug'
							>
								<span
									aria-hidden='true'
									className='mt-[0.5em] size-2 shrink-0 bg-window-foreground'
								/>
								{p}
							</li>
						))}
					</ul>

					<h2 className='mt-8 font-pixel text-2xl'>
						Cosa vuoi scoprire?
					</h2>

					<DialogMenu items={answers} className='mt-3' />
				</div>
			</section>

		</div>
	);
}
