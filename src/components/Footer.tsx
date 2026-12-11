import { Link } from 'react-router'

export function Footer() {
	return (
		<footer className='border-t-[3px] border-foreground mt-12 print:hidden'>
			<div className='mx-auto max-w-5xl px-4 sm:px-6 py-8 text-sm text-muted-foreground leading-relaxed'>
				<p>
					I risultati hanno scopo puramente indicativo e non
					costituiscono consulenza finanziaria.
				</p>
				<p className='mb-4'>
					Nessun dato viene inviato a server esterni. Tutto il calcolo
					avviene localmente nel tuo browser.
				</p>
				<p className='flex flex-wrap gap-x-6 gap-y-1'>
					<Link to='/privacy'>Privacy Policy</Link>
					<span>
						Sviluppato da{' '}
						<a
							href='https://www.linkedin.com/in/tiziano-cappai-1b5271153/'
							target='_blank'
							rel='noopener noreferrer'
						>
							Cappai Tiziano
						</a>
					</span>
				</p>
			</div>
		</footer>
	);
}
