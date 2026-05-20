// This file contains a collection of classes which make it easier to perform
// batch rendering of Canvas2D primitives. The advantage of this over just doing
// ctx.beginPath() ... ctx.rect(...) ... ctx.endPath() is that you can construct
// several different batch renderers are the same time, then decide on their
// paint order at the end.
//
// See FlamechartPanZoomView.renderOverlays for an example of how this is used.

import { FlamechartImage } from './flamechart-image'

export interface TextArgs {
  text: string
  x: number
  y: number
}

export class BatchCanvasTextRenderer {
  private argsBatch: TextArgs[] = []

  text(args: TextArgs) {
    this.argsBatch.push(args)
  }

  fill(ctx: CanvasRenderingContext2D, color: string) {
    if (this.argsBatch.length === 0) return
    ctx.fillStyle = color
    for (let args of this.argsBatch) {
      ctx.fillText(args.text, args.x, args.y)
    }
    this.argsBatch = []
  }
}

export interface ImageArgs {
  image: FlamechartImage
  x: number
  y: number
  w: number
  h: number
}

export class BatchCanvasImageRenderer {
  private argsBatch: ImageArgs[] = []

  image(args: ImageArgs) {
    this.argsBatch.push(args)
  }

  fill(ctx: CanvasRenderingContext2D) {
    if (this.argsBatch.length === 0) return
    for (let args of this.argsBatch) {
      args.image.drawFitInRect(ctx, args.x, args.y, args.w, args.h)
    }
    this.argsBatch = []
  }
}

export interface RectArgs {
  x: number
  y: number
  w: number
  h: number
}

export class BatchCanvasRectRenderer {
  private argsBatch: RectArgs[] = []

  rect(args: RectArgs) {
    this.argsBatch.push(args)
  }

  private drawPath(ctx: CanvasRenderingContext2D, clearBatch: boolean) {
    ctx.beginPath()
    for (let args of this.argsBatch) {
      ctx.rect(args.x, args.y, args.w, args.h)
    }
    ctx.closePath()
    if (clearBatch) this.argsBatch = []
  }

  fill(ctx: CanvasRenderingContext2D, color: string, clearBatch: boolean = true) {
    if (this.argsBatch.length === 0) return
    ctx.fillStyle = color
    this.drawPath(ctx, clearBatch)
    ctx.fill()
  }

  stroke(ctx: CanvasRenderingContext2D, color: string, lineWidth: number, clearBatch: boolean = true) {
    if (this.argsBatch.length === 0) return
    ctx.strokeStyle = color
    ctx.lineWidth = lineWidth
    this.drawPath(ctx, clearBatch)
    ctx.stroke()
  }

  triangle(ctx: CanvasRenderingContext2D, color: string, size: number, clearBatch: boolean = true) {
    if (this.argsBatch.length === 0) return
    ctx.beginPath()
    for (const args of this.argsBatch) {
      if (args.w < size) continue
      if (args.h < size) continue
      ctx.moveTo(args.x, args.y) // Top-left corner
      ctx.lineTo(args.x + size, args.y) // Move to the right by 'size' units
      ctx.lineTo(args.x, args.y + size) // Move down by 'size' units
      ctx.closePath()
    }
    ctx.fillStyle = color
    ctx.fill()
    if (clearBatch) this.argsBatch = []
  }

  trapezoid(ctx: CanvasRenderingContext2D, color: string, size: number, clearBatch: boolean = true) {
    if (this.argsBatch.length === 0) return;
    ctx.beginPath();
    for (const args of this.argsBatch) {
      if (args.w < size) continue;
      if (args.h < size) continue;

      const topWidth = size * 0.5;
      const bottomWidth = 0.8 * size;
      const height = size;

      ctx.moveTo(args.x, args.y); // Top-left corner
      ctx.lineTo(args.x + topWidth, args.y); // Move to the right by 'topWidth' units
      ctx.lineTo(args.x + bottomWidth, args.y + height); // Move diagonally to the right by 'bottomWidth' and down by 'height' units
      ctx.lineTo(args.x, args.y + height); // Move to the left by 'bottomWidth' units
      ctx.closePath();
    }
    ctx.fillStyle = color;
    ctx.fill();
    if (clearBatch) this.argsBatch = [];
  }

}
