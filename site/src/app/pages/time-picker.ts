import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzTimePickerModule } from 'ng-zorro-antd/time-picker';
import { CssPanel } from '../shared/css-panel';
import { Demo } from '../shared/demo';
import { PageHead } from '../shared/page-head';

const IMPORTS = `import { NzTimePickerModule } from 'ng-zorro-antd/time-picker';

@Component({ imports: [NzTimePickerModule, FormsModule], /* ... */ })`;

@Component({
  selector: 'app-time-picker-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, NzTimePickerModule, Demo, CssPanel, PageHead],
  template: `
    <app-page-head title="Time picker">
      <ng-container sub>Figma nodes <code>1612:3566</code> (time-picker-desktop), <code>1613:9223</code> (menu cell, หน้า TimePicker) · <code>nz-time-picker</code> · ช่องใช้สไตล์เดียวกับ Date picker</ng-container>
    </app-page-head>

    <app-demo title="Sizes and states" description="nzFormat=&quot;HH:mm&quot; · nzNeedConfirm = ปุ่มท้ายแผง (Figma เขียน &quot;เลือก&quot; แต่ข้อความมาจาก locale เป็น &quot;ตกลง&quot;: ตั้ง provideNzConfig({ timePicker: { nzOkText: 'เลือก' } }) ถ้าต้องการ) · แผง 125 × 290 (จอ < 768px: ใส่ nzPopupClassName=&quot;aibox-time-picker-fit&quot; ให้แผงกว้างเท่าช่อง ดู demo ถัดไป) · nzStatus / nzDisabled · กดช่องเพื่อเปิดแผง" [code]="code" [ts]="imports">
      <div class="col">
        <nz-time-picker nzFormat="HH:mm" nzPlaceHolder="Placeholder" [nzNeedConfirm]="true" />
        <nz-time-picker nzFormat="HH:mm" nzSize="large" nzPlaceHolder="Placeholder" [nzNeedConfirm]="true" />
        <nz-time-picker nzFormat="HH:mm" nzSize="large" [ngModel]="value" [nzNeedConfirm]="true" />
        <nz-time-picker nzFormat="HH:mm" nzSize="large" nzStatus="error" nzPlaceHolder="Placeholder" />
        <nz-time-picker nzFormat="HH:mm" nzSize="large" nzDisabled nzPlaceHolder="Placeholder" />
      </div>
    </app-demo>

    <app-demo title="Narrow screens (aibox-time-picker-fit)" description="จอ < 768px: nzPopupClassName=&quot;aibox-time-picker-fit&quot; ทำให้แผงกว้างเท่าช่อง 2 คอลัมน์เท่ากัน (Figma time-picker-mobile) · ต้องตั้ง --aibox-time-field-width เป็นความกว้างช่อง (px) ที่ document.documentElement ตอนเปิดแผง · ไม่ใส่ class แผงกว้าง 125px" [code]="fitCode">
      <div class="col">
        <nz-time-picker nzFormat="HH:mm" nzSize="large" nzPopupClassName="aibox-time-picker-fit" nzPlaceHolder="Placeholder" [nzNeedConfirm]="true" (nzOpenChange)="onOpen($event, fitHost)" #fitHost />
      </div>
    </app-demo>

    <app-css-panel id="time-picker" />
  `,
  styles: `.col { display: grid; gap: var(--aibox-spacing-4); width: 309px; max-width: 100%; }`,
})
export class TimePickerPage {
  protected readonly imports = IMPORTS;
  protected onOpen(open: boolean, host: unknown): void {
    const el = (host as { elementRef?: { nativeElement: HTMLElement } }).elementRef?.nativeElement ?? (host as HTMLElement);
    if (open && el?.getBoundingClientRect) document.documentElement.style.setProperty('--aibox-time-field-width', el.getBoundingClientRect().width + 'px');
  }
  protected readonly fitCode = `<nz-time-picker #host nzFormat="HH:mm" nzPopupClassName="aibox-time-picker-fit"
  (nzOpenChange)="open($event, host)" />

// open(isOpen: boolean, host: NzTimePickerComponent) {
//   if (isOpen) document.documentElement.style.setProperty('--aibox-time-field-width', host.elementRef.nativeElement.getBoundingClientRect().width + 'px');
// }`;
  protected readonly value = new Date(2024, 0, 1, 2, 30);
  protected readonly code = `<nz-time-picker nzFormat="HH:mm" nzPlaceHolder="Placeholder" [nzNeedConfirm]="true" />
<nz-time-picker nzFormat="HH:mm" nzSize="large" nzPlaceHolder="Placeholder" [nzNeedConfirm]="true" />
<nz-time-picker nzFormat="HH:mm" nzSize="large" nzStatus="error" />
<nz-time-picker nzFormat="HH:mm" nzSize="large" nzDisabled />`;
}
