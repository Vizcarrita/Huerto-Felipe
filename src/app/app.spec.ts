import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { appConfig } from './app.config';

describe('Catálogo', () => {
  beforeEach(() => {
    // Node define su propio localStorage vacío, que tapa el de jsdom.
    const datos = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (clave: string) => datos.get(clave) ?? null,
      setItem: (clave: string, valor: string) => datos.set(clave, valor),
    });
    TestBed.configureTestingModule({ providers: appConfig.providers });
  });

  it('muestra el título y suma los productos agregados', async () => {
    const harness = await RouterTestingHarness.create('/');
    const pagina = harness.routeNativeElement!;
    expect(pagina.parentElement!.querySelector('h1')?.textContent).toContain(
      'El huerto del tio felipe',
    );

    const agregar = () =>
      pagina.querySelector<HTMLButtonElement>(
        'button[aria-label^="Agregar"][aria-label$="Tomate"]',
      )!;
    agregar().click();
    await harness.fixture.whenStable();
    agregar().click();
    await harness.fixture.whenStable();

    expect(pagina.querySelector('aside')?.textContent).toContain('Tomate x 2');
    expect(pagina.querySelector('aside')?.textContent).toContain('3.000');
  });
});
