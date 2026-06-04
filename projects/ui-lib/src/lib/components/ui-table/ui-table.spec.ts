import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiTableComponent } from './ui-table';

describe('UiTableComponent', () => {
  let component: UiTableComponent<unknown>;
  let fixture: ComponentFixture<UiTableComponent<unknown>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UiTableComponent<unknown>);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('columns', [{ key: 'id', header: 'ID' }]);
    fixture.componentRef.setInput('rows', []);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
