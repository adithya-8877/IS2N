import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImageFeed } from './image-feed';

describe('ImageFeed', () => {
  let component: ImageFeed;
  let fixture: ComponentFixture<ImageFeed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImageFeed],
    }).compileComponents();

    fixture = TestBed.createComponent(ImageFeed);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
