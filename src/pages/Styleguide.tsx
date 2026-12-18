import type { ReactNode } from 'react'
import { Avatar } from '../components/Avatar'
import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { ContactCard } from '../components/ContactCard'
import { cx } from '../components/cx'
import { ExampleCard } from '../components/ExampleCard'
import { GifCard } from '../components/GifCard'
import { InfoCard } from '../components/InfoCard'
import { InputPreview } from '../components/Input'
import { LinkRow } from '../components/LinkRow'
import { Photo } from '../components/Photo'
import { ProgressSegment } from '../components/ProgressSegment'
import { QrSlot } from '../components/QrSlot'
import { Sticker } from '../components/Sticker'
import { Toast } from '../components/Toast'
import { TopBar } from '../components/TopBar'

/** One block of the Figma "Components" frame: a label, then the component. */
function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="flex max-w-full flex-col items-start gap-3">
      <h2 className="text-caption-bold text-gray-300">{label}</h2>
      {children}
    </section>
  )
}

/** A variant set: the variants side by side (or stacked), 17 px inset, 16 px apart. */
function Variants({ children, column = false }: { children: ReactNode; column?: boolean }) {
  return (
    <div className="max-w-full overflow-x-auto">
      <div className={cx('flex gap-4 p-[17px]', column ? 'flex-col items-start' : 'items-center')}>
        {children}
      </div>
    </div>
  )
}

/** /styleguide — mirrors the Figma "Components" frame (51:138). */
export default function Styleguide() {
  return (
    <main className="flex min-h-dvh flex-col items-start gap-10 bg-gray-900 px-5 py-12 sm:p-12">
      <h1 className="text-heading text-lime-500">Components</h1>

      <Section label="Button — Type × State">
        <Variants>
          <Button>Submit</Button>
          <Button pressed>Submit</Button>
          <Button disabled>Submit</Button>
          <Button variant="secondary">Submit</Button>
          <Button variant="secondary" pressed>
            Submit
          </Button>
          <Button variant="secondary" disabled>
            Submit
          </Button>
          <Button loading>Sending…</Button>
        </Variants>
      </Section>

      <Section label="Input — State">
        <Variants>
          <InputPreview state="empty" placeholder="Brand" value="" className="w-60 shrink-0" />
          <InputPreview state="focused" placeholder="Brand" value="" className="w-60 shrink-0" />
          <InputPreview state="typing" placeholder="Brand" value="Yamaha" className="w-60 shrink-0" />
          <InputPreview state="filled" placeholder="Brand" value="Yamaha" className="w-60 shrink-0" />
          <InputPreview state="error" placeholder="Brand" value="" className="w-60 shrink-0" />
        </Variants>
      </Section>

      <Section label="Progress segment — State (16 in a row)">
        <Variants>
          <ProgressSegment state="done" />
          <ProgressSegment state="current" />
          <ProgressSegment state="upcoming" />
          <ProgressSegment state="skipped" />
        </Variants>
      </Section>

      <Section label="Top bar — Back (hidden on question 1)">
        <Variants column>
          <TopBar onBack={() => {}} counter={{ current: 7, total: 16 }} className="w-[390px]" />
          <TopBar counter={{ current: 7, total: 16 }} className="w-[390px]" />
        </Variants>
      </Section>

      <Section label="Chip · Sticker">
        <div className="flex items-center gap-6">
          <Chip>What brand is this?</Chip>
          <Sticker>16 brands</Sticker>
        </div>
      </Section>

      <Section label="Info card">
        <InfoCard title="No cheating." className="w-[350px] max-w-full">
          We can’t check. But it’s way more fun to argue it out with each other than to ask an AI.
        </InfoCard>
      </Section>

      <Section label="Photo slot (image fills the frame, chip stays on top)">
        <Variants>
          <Photo state="default" className="h-[300px] w-[350px] shrink-0" />
          <Photo state="loading" className="h-[300px] w-[350px] shrink-0" />
          <Photo state="error" className="h-[300px] w-[350px] shrink-0" />
        </Variants>
      </Section>

      <Section label="Toast — Type (slides in from the top, auto-hides)">
        <Variants column>
          <Toast type="error" className="w-[350px]">
            Couldn’t send your answers. Check the connection and try again.
          </Toast>
          <Toast type="info" className="w-[350px]">
            Answer saved.
          </Toast>
        </Variants>
      </Section>

      <Section label="Link row — Network">
        <Variants column>
          <LinkRow network="telegram" className="w-[316px]" />
          <LinkRow network="instagram" className="w-[316px]" />
        </Variants>
      </Section>

      <Section label="Avatar">
        <Avatar />
      </Section>

      <Section label="Contact card (avatar + name + pitch + link rows)">
        <ContactCard className="w-[350px] max-w-full" />
      </Section>

      <Section label="QR slot (desktop screen)">
        <QrSlot />
      </Section>

      <Section label="Example card — Side (intro example, shown as a tilted pair)">
        <Variants>
          <ExampleCard side="picture" />
          <ExampleCard side="answer" />
        </Variants>
      </Section>

      <Section label="GIF card (Counting screen; real GIF fills the frame)">
        <GifCard />
      </Section>
    </main>
  )
}
