import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { CssPanel } from '../shared/css-panel';
import { Demo } from '../shared/demo';
import { Note } from '../shared/note';
import { PageHead } from '../shared/page-head';

const IMPORTS = `import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSelectModule } from 'ng-zorro-antd/select';

@Component({ imports: [FormsModule, NzIconModule, NzSelectModule], /* ... */ })
export class Example {
  value: string | null = null;
}`;

@Component({
  selector: 'app-select-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, NzIconModule, NzSelectModule, Demo, CssPanel, Note, PageHead],
  template: `
    <app-page-head title="Select">
      <ng-container sub>Figma nodes <code>1592:6210</code> (select-search), <code>1:7137</code> (select), <code>1:7626</code> (content-list)</ng-container>
      <p class="note">ใส่ <code>[nzOptionHeightPx]="50"</code> เสมอ เพราะ option แถวละ 50px ใน Figma (ค่าเริ่มต้นของ ng-zorro คือ 32px)</p>
      <app-note>ng-zorro 18 / 19: <code>nzMode="multiple"</code> และ <code>"tags"</code> ไม่แสดงลูกศรโดยค่าเริ่มต้น ใส่ <code>[nzShowArrow]="true"</code> (ng-zorro 20 ขึ้นไปแสดงเอง; CSS แก้ให้ไม่ได้)</app-note>
    </app-page-head>

    <app-demo title="Sizes" description="default = Figma small (40px) · nzSize=&quot;large&quot; = 48px" [code]="sizes" [ts]="imports">
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="a" nzPlaceHolder="Select" [nzOptionHeightPx]="50" style="width: 240px">
        @for (o of options; track o) { <nz-option [nzValue]="o" [nzLabel]="o" /> }
      </nz-select>
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="b" nzSize="large" nzPlaceHolder="Select" [nzOptionHeightPx]="50" style="width: 240px">
        @for (o of options; track o) { <nz-option [nzValue]="o" [nzLabel]="o" /> }
      </nz-select>
    </app-demo>

    <app-demo title="Small list" description="รายการใน popup ของ Select ขนาด small (แถวสูง 40 · 14/24): ใส่ [nzDropdownClassName]=&quot;'aibox-select-dropdown--small'&quot; เพราะ overlay ไม่รู้ขนาดของช่อง · popup ห่างจากช่อง 2px" [code]="smallList" [ts]="imports">
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="a" nzPlaceHolder="Select" nzDropdownClassName="aibox-select-dropdown--small" [nzOptionHeightPx]="40" style="width: 240px">
        @for (o of options; track o) { <nz-option [nzValue]="o" [nzLabel]="o" /> }
      </nz-select>
    </app-demo>

    <app-demo title="Rows with description" description="nz-option nzCustomContent + aibox-option / -icon / -text / -title / -desc (ชุดเดียวกับ Cascader) · แถวสูง 74px · ใส่ aibox-select-dropdown--small ได้ 62px (หัวข้อ 14/24 คำอธิบาย 12/22)" [code]="described" [ts]="imports">
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="a" nzPlaceHolder="Select" [nzOptionHeightPx]="74" style="width: 280px">
        @for (o of options; track o) {
          <nz-option [nzValue]="o" [nzLabel]="o" nzCustomContent>
            <span class="aibox-option">
              <span class="aibox-option-icon"><nz-icon nzType="smile" nzTheme="outline" /></span>
              <span class="aibox-option-text"><span class="aibox-option-title">{{ o }}</span><span class="aibox-option-desc">Description of {{ o }}</span></span>
            </span>
          </nz-option>
        }
      </nz-select>
    </app-demo>

    <app-demo title="Search and clear" description="nzShowSearch (ไอคอน search แทนลูกศรตอนเปิด) · nzAllowClear" [code]="search" [ts]="imports">
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="c" nzShowSearch nzAllowClear nzPlaceHolder="Search" [nzOptionHeightPx]="50" style="width: 240px">
        @for (o of options; track o) { <nz-option [nzValue]="o" [nzLabel]="o" /> }
      </nz-select>
    </app-demo>

    <app-demo title="Multiple and tags" description="nzMode=&quot;multiple&quot; / &quot;tags&quot; (Figma Tag Selection) · กล่องสูงขึ้นตามจำนวนแท็ก แท็กขึ้นบรรทัดใหม่ห่างกัน 8px" [code]="multiple" [ts]="imports">
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="m1" nzMode="multiple" nzPlaceHolder="Select" [nzOptionHeightPx]="50" [nzShowArrow]="true" style="width: 360px">
        @for (o of options; track o) { <nz-option [nzValue]="o" [nzLabel]="o" /> }
      </nz-select>
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="m2" nzMode="multiple" nzSize="large" nzPlaceHolder="Large" [nzOptionHeightPx]="50" [nzShowArrow]="true" style="width: 360px">
        @for (o of options; track o) { <nz-option [nzValue]="o" [nzLabel]="o" /> }
      </nz-select>
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="m3" nzMode="tags" nzPlaceHolder="Type and press Enter" [nzShowArrow]="true" style="width: 360px"></nz-select>
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [ngModel]="options" nzMode="multiple" nzDisabled style="width: 360px">
        @for (o of options; track o) { <nz-option [nzValue]="o" [nzLabel]="o" /> }
      </nz-select>
    </app-demo>

    <app-demo title="Multiple with names" description="class aibox-select-naming + [nzCustomTemplate] (Figma Tag Selection: user selecting / selected) · แท็กชื่อคนสูง 24px ขนาดปกติ, 30px กับ nzSize=&quot;large&quot; · สี avatar ใช้ aibox-avatar-blue / -sea / -gray / -yellow / -red" [code]="naming" [ts]="imports">
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="p1" class="aibox-select-naming" nzMode="multiple" nzPlaceHolder="Select people" [nzCustomTemplate]="person" [nzOptionHeightPx]="50" style="width: 460px">
        @for (o of people; track o.value) { <nz-option [nzValue]="o.value" [nzLabel]="o.label" /> }
      </nz-select>
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="p2" class="aibox-select-naming" nzSize="large" nzMode="multiple" nzPlaceHolder="Select people" [nzCustomTemplate]="person" [nzOptionHeightPx]="50" style="width: 585px">
        @for (o of people; track o.value) { <nz-option [nzValue]="o.value" [nzLabel]="o.label" /> }
      </nz-select>
      <ng-template #person let-selected>
        <span class="aibox-tag-avatar aibox-avatar-{{ color(selected.nzValue) }}"><span nz-icon nzType="user"></span></span>
        <span class="aibox-tag-name">{{ selected.nzLabel }}</span>
      </ng-template>
    </app-demo>

    <app-demo title="Tag Selection views" description="Figma Tag Selection column view / list view · aibox-select-naming ตามเดิม = แบบคอลัมน์ (แท็กเรียงต่อกัน) · เพิ่ม aibox-select-list = แบบรายการ (หนึ่งแท็กต่อบรรทัด) · เพิ่ม aibox-select-scroll = กล่องสูงสุด 420px แล้วเลื่อน (ปรับด้วย --aibox-select-max-h)" [code]="views" [ts]="imports">
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="v1" class="aibox-select-naming aibox-select-scroll" nzSize="large" nzMode="multiple" [nzCustomTemplate]="person" [nzOptionHeightPx]="50" style="width: 724px">
        @for (o of people; track o.value) { <nz-option [nzValue]="o.value" [nzLabel]="o.label" /> }
      </nz-select>
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="v2" class="aibox-select-naming aibox-select-list aibox-select-scroll" nzSize="large" nzMode="multiple" [nzCustomTemplate]="person" [nzOptionHeightPx]="50" style="width: 724px; --_select-max-h: 340px">
        @for (o of people; track o.value) { <nz-option [nzValue]="o.value" [nzLabel]="o.label" /> }
      </nz-select>
    </app-demo>

    <app-demo title="States" description="error · disabled" [code]="states" [ts]="imports">
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" nzStatus="error" nzPlaceHolder="Error" [nzOptionHeightPx]="50" style="width: 240px">
        @for (o of options; track o) { <nz-option [nzValue]="o" [nzLabel]="o" /> }
      </nz-select>
      <nz-select nzNotFoundContent="ไม่พบข้อมูล" nzDisabled nzPlaceHolder="Disabled" style="width: 240px"></nz-select>
    </app-demo>

    <app-demo title="Filter select" description="class aibx-filter-select บน nz-select (Figma filter-select 4545:2171) · aibx-filter-select--2xsmall = ขนาดเล็ก · dropdown ใช้ nzDropdownClassName=&quot;aibx-filter-select-dropdown&quot;" [code]="filter" [ts]="imports">
      <nz-select class="aibx-filter-select" nzAllowClear nzPlaceHolder="สถานะ" nzNotFoundContent="ไม่พบข้อมูล" nzDropdownClassName="aibx-filter-select-dropdown" style="width: 160px">
        <nz-option nzValue="a" nzLabel="ใช้งาน" />
        <nz-option nzValue="b" nzLabel="ปิดใช้งาน" />
      </nz-select>
      <nz-select class="aibx-filter-select aibx-filter-select--2xsmall" nzPlaceHolder="สถานะ" nzNotFoundContent="ไม่พบข้อมูล" nzDropdownClassName="aibx-filter-select-dropdown" style="width: 140px">
        <nz-option nzValue="a" nzLabel="ใช้งาน" />
        <nz-option nzValue="b" nzLabel="ปิดใช้งาน" />
      </nz-select>
    </app-demo>

    <app-css-panel id="select" />
  `,
  styles: `.note { margin-top: var(--aibox-spacing-2); }`,
})
export class SelectPage {
  protected a: string | null = null;
  protected b: string | null = null;
  protected c: string | null = null;
  protected readonly people = [
    { value: '1', label: 'กนกพร รักประเทศไทย', color: 'blue' },
    { value: '2', label: 'กาญจนาพร เอี่ยมศีมงคลชัย', color: 'sea' },
    { value: '3', label: 'กุลชัย สมาธิสติภาวนา', color: 'gray' },
    { value: '4', label: 'กุลวดี แซ่เลี้ยว', color: 'yellow' },
    { value: '5', label: 'ขจรศักดิ์ รุ่งเรืองโรจนะ', color: 'red' },
  ];
  protected v1: string[] = ['1','2','3','4','5','1','2','3','4','5','1','2','3','4','5','1','2','3','4','5'];
  protected v2: string[] = ['1','2','3','4','5','1','2','3','4','5'];
  protected p1: string[] = ['1', '2'];
  protected p2: string[] = ['1', '2', '3', '4', '5'];
  protected color(v: string) {
    return this.people.find((x) => x.value === v)?.color ?? 'blue';
  }
  protected m1: string[] = ['Draft', 'Approved'];
  protected m2: string[] = ['Draft', 'In progress', 'Approved', 'Rejected'];
  protected m3: string[] = ['one', 'two'];
  protected readonly options = ['Draft', 'In progress', 'Approved', 'Rejected'];
  protected readonly imports = IMPORTS;
  protected readonly smallList = `<nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="value" nzPlaceHolder="Select" nzDropdownClassName="aibox-select-dropdown--small" [nzOptionHeightPx]="40">
  <nz-option nzValue="a" nzLabel="Option A" />
</nz-select>`;
  protected readonly described = `<nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="value" nzPlaceHolder="Select" [nzOptionHeightPx]="74">
  <nz-option nzValue="a" nzLabel="Draft" nzCustomContent>
    <span class="aibox-option">
      <span class="aibox-option-icon"><nz-icon nzType="smile" nzTheme="outline" /></span>
      <span class="aibox-option-text">
        <span class="aibox-option-title">Draft</span>
        <span class="aibox-option-desc">Not yet submitted</span>
      </span>
    </span>
  </nz-option>
</nz-select>`;
  protected readonly sizes = `<nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="value" nzPlaceHolder="Select" [nzOptionHeightPx]="50">
  @for (o of options; track o) {
    <nz-option [nzValue]="o" [nzLabel]="o" />
  }
</nz-select>

<nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="value" nzSize="large" nzPlaceHolder="Select" [nzOptionHeightPx]="50">
  @for (o of options; track o) {
    <nz-option [nzValue]="o" [nzLabel]="o" />
  }
</nz-select>`;
  protected readonly search = `<nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="value" nzShowSearch nzAllowClear nzPlaceHolder="Search" [nzOptionHeightPx]="50">
  @for (o of options; track o) {
    <nz-option [nzValue]="o" [nzLabel]="o" />
  }
</nz-select>`;
  protected readonly multiple = `<!-- [nzShowArrow]="true": needed on ng-zorro 18 / 19 (multiple and tags have no arrow by default there); 20+ shows it anyway -->
<nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="value" nzMode="multiple" nzPlaceHolder="Select" [nzOptionHeightPx]="50" [nzShowArrow]="true">
  @for (o of options; track o) {
    <nz-option [nzValue]="o" [nzLabel]="o" />
  }
</nz-select>

<nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="tags" nzMode="tags" nzPlaceHolder="Type and press Enter" [nzShowArrow]="true" />`;
  protected readonly naming = `<nz-select nzNotFoundContent="ไม่พบข้อมูล" [(ngModel)]="value" class="aibox-select-naming" nzMode="multiple"
  nzPlaceHolder="Select people" [nzCustomTemplate]="person" [nzOptionHeightPx]="50">
  @for (o of people; track o.value) {
    <nz-option [nzValue]="o.value" [nzLabel]="o.label" />
  }
</nz-select>

<!-- the selected item: avatar (blue / sea / gray / yellow / red) + name; nzSize="large" makes it 30px -->
<ng-template #person let-selected>
  <span class="aibox-tag-avatar aibox-avatar-{{ color(selected.nzValue) }}"><span nz-icon nzType="user"></span></span>
  <span class="aibox-tag-name">{{ selected.nzLabel }}</span>
</ng-template>`;
  protected readonly views = `<!-- column view (default wrapping layout), scrolls after 456px -->
<nz-select nzNotFoundContent="ไม่พบข้อมูล" class="aibox-select-naming aibox-select-scroll" nzSize="large" nzMode="multiple" [nzCustomTemplate]="person" />

<!-- list view: one tag per row; --_select-max-h changes where it starts to scroll -->
<nz-select nzNotFoundContent="ไม่พบข้อมูล" class="aibox-select-naming aibox-select-list aibox-select-scroll" nzSize="large" nzMode="multiple"
  [nzCustomTemplate]="person" style="--_select-max-h: 340px" />`;
  protected readonly filter = `<nz-select class="aibx-filter-select" nzAllowClear nzPlaceHolder="สถานะ" nzNotFoundContent="ไม่พบข้อมูล" nzDropdownClassName="aibx-filter-select-dropdown">…</nz-select>
<nz-select class="aibx-filter-select aibx-filter-select--2xsmall" nzPlaceHolder="สถานะ" nzDropdownClassName="aibx-filter-select-dropdown">…</nz-select>`;
  protected readonly states = `<nz-select nzNotFoundContent="ไม่พบข้อมูล" nzStatus="error" nzPlaceHolder="Error" [nzOptionHeightPx]="50">
  @for (o of options; track o) {
    <nz-option [nzValue]="o" [nzLabel]="o" />
  }
</nz-select>
<nz-select nzNotFoundContent="ไม่พบข้อมูล" nzDisabled nzPlaceHolder="Disabled"></nz-select>`;
}
