"use client";

import { useState } from "react";
import { DesignSystemSection } from "@/components/design-system/section";
import { DesignSystemSpecimen } from "@/components/design-system/specimen";
import Input from "@/components/ui/input";
import { RadioGroup } from "@/components/ui/radio-group";
import Button from "@/components/ui/button";

const deliveryOptions = [
  { value: "standard", label: "Standard Delivery", description: "3–5 business days", trailingText: "Free" },
  { value: "express", label: "Express Delivery", description: "1–2 business days", trailingText: "$14.90" },
  { value: "pickup", label: "Store Pickup", description: "NÉORA SoHo", trailingText: "Free" },
];

const paymentOptions = [
  { value: "card", label: "Visa •••• 4242", description: "Expires 08/29", icon: <PaymentCardIcon /> },
  { value: "apple", label: "Apple Pay", description: "Confirm with Face ID" },
  { value: "cash", label: "Cash on Delivery", description: "Pay the courier" },
];

const sizeOptions = ["XS", "S", "M", "L"].map((size) => ({ value: size, label: size }));

const colorOptions = [
  { value: "blue", label: "Niebieski", color: "#3169a9" },
  { value: "cream", label: "Kremowy", color: "#f5e9cf" },
  { value: "ochre", label: "Ochra", color: "#d6972c" },
  { value: "burgundy", label: "Bordowy", color: "#81314f" },
  { value: "forest", label: "Zielony", color: "#285c4c" },
];

export function FormShowcase() {
  const [delivery, setDelivery] = useState("standard");
  const [payment, setPayment] = useState("");
  const [size, setSize] = useState("S");
  const [color, setColor] = useState("blue");
  const [requiredSize, setRequiredSize] = useState("");
  const [stockSize, setStockSize] = useState("M");
  const [mediumAvailable, setMediumAvailable] = useState(true);

  const stockOptions = sizeOptions.map((option) => ({
    ...option,
    disabled: option.value === "M" && !mediumAvailable,
  }));

  return (
    <>
      <div className="border-t border-default pt-14">
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          Design system / 03
        </p>
        <h2 className="text-4xl sm:text-5xl">Pola formularza</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Pola i wybory potrzebne na ekranach logowania, wyszukiwania, produktu oraz zamówienia.
          Kliknij kontrolki, aby sprawdzić ich zachowanie.
        </p>
      </div>

      <DesignSystemSection id="text-inputs-heading" title="Pola tekstowe">
        <div className="overflow-hidden rounded-2xl border border-default">
          <DesignSystemSpecimen name="E-mail" details="Pole wymagane">
            <label htmlFor="demo-email" className="block">Adres e-mail</label>
            <Input
              type="email"
              name="demo-email"
              id="demo-email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </DesignSystemSpecimen>
          <DesignSystemSpecimen name="Hasło" details="Pole typu password">
            <label htmlFor="demo-password" className="block">Hasło</label>
            <Input
              type="password"
              name="demo-password"
              id="demo-password"
              placeholder="Wpisz hasło"
              autoComplete="current-password"
              required
            />
          </DesignSystemSpecimen>
          <DesignSystemSpecimen name="Wyszukiwanie" details="Pole typu search">
            <label htmlFor="demo-search" className="block">Szukaj produktów</label>
            <Input
              type="search"
              name="demo-search"
              id="demo-search"
              placeholder="Moda męska"
            />
          </DesignSystemSpecimen>
          <DesignSystemSpecimen name="Tekst" details="Kod promocyjny · bez ikony">
            <label htmlFor="demo-promo" className="block">Kod promocyjny</label>
            <Input
              type="text"
              name="demo-promo"
              id="demo-promo"
              placeholder="Dodaj kod"
              autoComplete="off"
            />
          </DesignSystemSpecimen>
          <DesignSystemSpecimen name="Ikona po prawej" details="Opcjonalny element dekoracyjny">
            <label htmlFor="demo-reference" className="block">Numer referencyjny</label>
            <Input
              type="text"
              name="demo-reference"
              id="demo-reference"
              icon={{ end: "shopping-bag" }}
              placeholder="Wpisz numer"
            />
          </DesignSystemSpecimen>
        </div>
      </DesignSystemSection>

      <DesignSystemSection id="selection-heading" title="Wybór jednej opcji" description="Natywne grupy radio">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-default p-5 sm:p-7">
            <RadioGroup
              name="demo-delivery"
              legend="Sposób dostawy"
              options={deliveryOptions}
              value={delivery}
              onValueChange={setDelivery}
              required
            />
          </div>
          <div className="rounded-2xl border border-default p-5 sm:p-7">
            <RadioGroup
              name="demo-payment"
              legend="Sposób płatności"
              options={paymentOptions}
              value={payment}
              onValueChange={setPayment}
              hint="Przykład zaczyna się bez zaznaczonej opcji."
              required
            />
          </div>
          <div className="rounded-2xl border border-default p-5 sm:p-7">
            <RadioGroup
              name="demo-size"
              legend="Rozmiar"
              options={sizeOptions}
              variant="size"
              value={size}
              onValueChange={setSize}
              required
            />
          </div>
          <div className="rounded-2xl border border-default p-5 sm:p-7">
            <RadioGroup
              name="demo-color"
              legend="Kolor"
              options={colorOptions}
              variant="color"
              value={color}
              onValueChange={setColor}
              required
            />
          </div>
        </div>
      </DesignSystemSection>

      <DesignSystemSection id="field-states-heading" title="Stany i komunikaty">
        <div className="grid gap-6 rounded-2xl border border-default p-5 sm:grid-cols-2 sm:p-8">
          <div>
            <label htmlFor="demo-error" className="block">E-mail z błędem</label>
            <Input id="demo-error" name="demo-error" type="email" defaultValue="niepoprawny-adres" required aria-invalid="true" aria-describedby="demo-error-message" />
            <p id="demo-error-message">Wpisz poprawny adres e-mail.</p>
          </div>
          <div>
            <label htmlFor="demo-hint" className="block">Pole z podpowiedzią</label>
            <Input id="demo-hint" name="demo-hint" placeholder="Wpisz tekst" aria-describedby="demo-hint-message" />
            <p id="demo-hint-message">Podpowiedź pozostaje powiązana z polem.</p>
          </div>
          <div>
            <label htmlFor="demo-disabled" className="block">Pole nieaktywne</label>
            <Input id="demo-disabled" name="demo-disabled" defaultValue="Niedostępne" disabled />
          </div>
          <div>
            <label htmlFor="demo-readonly" className="block">Tylko do odczytu</label>
            <Input id="demo-readonly" name="demo-readonly" defaultValue="NEO-2094" readOnly />
          </div>
          <div className="sm:col-span-2">
            <RadioGroup
              name="demo-radio-error"
              legend="Wybierz rozmiar"
              options={sizeOptions}
              variant="size"
              value={requiredSize}
              onValueChange={setRequiredSize}
              error={requiredSize ? undefined : "Wybierz rozmiar przed dodaniem produktu do koszyka."}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <RadioGroup
              name="demo-stock-change"
              legend="Dostępność rozmiaru"
              options={stockOptions}
              variant="size"
              value={stockSize}
              onValueChange={setStockSize}
              error={!stockSize ? "Wybrany rozmiar jest niedostępny. Wybierz ponownie." : undefined}
              required
            />
            <Button
              className="mt-4"
              variant="outline"
              onClick={() => {
                const nextAvailable = !mediumAvailable;
                setMediumAvailable(nextAvailable);
                if (!nextAvailable && stockSize === "M") setStockSize("");
              }}
            >
              {mediumAvailable ? "Oznacz M jako niedostępny" : "Przywróć dostępność M"}
            </Button>
          </div>
          <div className="sm:col-span-2">
            <RadioGroup
              name="demo-radio-disabled"
              legend="Niedostępny wybór"
              options={sizeOptions}
              variant="size"
              defaultValue="M"
              disabled
            />
          </div>
        </div>
      </DesignSystemSection>
    </>
  );
}

function PaymentCardIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>;
}
