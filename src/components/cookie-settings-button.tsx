"use client";

import { Bi } from "@/components/site-lang";
import { OPEN_EVENT } from "@/lib/consent";

// Reopens the consent banner so readers can change or withdraw their choice.
export function CookieSettingsButton() {
	return (
		<button
			type="button"
			className="hover:underline cursor-pointer"
			onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
		>
			<Bi en="Cookie settings" es="Configurar cookies" />
		</button>
	);
}
