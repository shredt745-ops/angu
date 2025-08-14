import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-test-migration',
  template: '<div>Test Component</div>'
})
export class TestMigrationComponent {
  @Input() public model: any;
  @Input() public data: any;

  public onSaveClick(): void {
    this.model.requisitionId = 145;
    this.model.comment = 'value';
    this.model.status = 8;
    this.model.finilizeReasonId = 4;
  }

  public onDataUpdate(): void {
    this.data.name = 'test';
    this.data.value = 123;
  }
}
