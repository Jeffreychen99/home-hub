"""Fit source silhouettes with continuous curves or deliberately straight rails."""
from PIL import Image
from math import hypot

def contours(mask):
    edges={}
    for x,y in mask:
        for a,b,neighbor in [((x,y),(x+1,y),(x,y-1)),((x+1,y),(x+1,y+1),(x+1,y)),((x+1,y+1),(x,y+1),(x,y+1)),((x,y+1),(x,y),(x-1,y))]:
            if neighbor not in mask:edges.setdefault(a,[]).append(b)
    loops=[]
    while edges:
        start=next(iter(edges));at=start;loop=[]
        while True:
            loop.append(at);n=edges[at].pop()
            if not edges[at]:del edges[at]
            at=n
            if at==start:break
        if len(loop)>=4:loops.append(loop)
    return loops

def draw_smooth_glyph(pen,shape,scale,bottom,tolerance=.2,curve_radius=1,linear=False):
    """Fit continuous source contours; do not round each raster stair separately.

    Potrace is a build-only dependency. Its polygon/curve fit preserves long rails
    and diagonal strokes while fitting the sampled bowls with continuous cubics.
    `curve_radius` remains an ignored compatibility argument for older callers.
    """
    from potrace import Bitmap
    from fontTools.pens.cu2quPen import Cu2QuPen
    xmin=min(x for x,y in shape);xmax=max(x for x,y in shape)
    ymin=min(y for x,y in shape);ymax=max(y for x,y in shape)
    pad=2
    # Potrace expects black foreground and white background.
    image=Image.new('L',(xmax-xmin+1+2*pad,ymax-ymin+1+2*pad),255)
    for x,y in shape:image.putpixel((x-xmin+pad,y-ymin+pad),0)
    paths=Bitmap(image).trace(turdsize=0,alphamax=0 if linear else 1,opticurve=True,opttolerance=tolerance)
    def point(p):
        return ((p.x+xmin-pad+.5)*scale,(bottom+1-(p.y+ymin-pad))*scale)
    curve=Cu2QuPen(pen,max_err=.5,reverse_direction=False)
    for path in paths:
        if linear:
            # Subpixel vertical drift on a long horizontal rail is sampling noise.
            # Leave diagonal and vertical coordinates alone.
            pts=[point(path.start_point)]
            for segment in path:pts.extend([point(segment.c),point(segment.end_point)])
            if pts[-1]==pts[0]:pts.pop()
            pts=[list(p) for i,p in enumerate(pts) if p!=pts[i-1]]
            for axis in (1,):
                groups=list(range(len(pts)))
                def find(i):
                    while groups[i]!=i:i=groups[i]
                    return i
                for i,a in enumerate(pts):
                    j=(i+1)%len(pts);b=pts[j]
                    if abs(a[axis]-b[axis])<=1.05*scale and abs(a[1-axis]-b[1-axis])>=3.5*scale:
                        groups[find(j)]=find(i)
                for group in {find(i) for i in range(len(pts))}:
                    ids=[i for i in range(len(pts)) if find(i)==group]
                    value=sum(pts[i][axis] for i in ids)/len(ids)
                    for i in ids:pts[i][axis]=value
            curve.moveTo(tuple(pts[0]))
            for pt in pts[1:]:curve.lineTo(tuple(pt))
            curve.closePath();continue
        curve.moveTo(point(path.start_point))
        for segment in path:
            if segment.is_corner:
                curve.lineTo(point(segment.c));curve.lineTo(point(segment.end_point))
            else:
                curve.curveTo(point(segment.c1),point(segment.c2),point(segment.end_point))
        curve.closePath()


def draw_pixel_glyph(pen,shape,scale,bottom):
    # Preserve uncommon atlas symbols verbatim; smoothing must not merge accents.
    for loop in contours(shape):
        simple=[]
        for i,a in enumerate(loop):
            before=loop[i-1];after=loop[(i+1)%len(loop)]
            if (a[0]-before[0])*(after[1]-a[1])!=(a[1]-before[1])*(after[0]-a[0]):simple.append(a)
        pts=[(round((x+.5)*scale),round((bottom+1-y)*scale)) for x,y in simple]
        corners=[]
        for i,pt in enumerate(pts):
            def toward(other):
                dx,dy=other[0]-pt[0],other[1]-pt[1];length=hypot(dx,dy);radius=min(length/2,.35*scale)
                return (pt[0]+dx/length*radius,pt[1]+dy/length*radius)
            corners.append((toward(pts[i-1]),pt,toward(pts[(i+1)%len(pts)])))
        pen.moveTo(corners[0][0])
        for incoming,control,outgoing in corners:pen.lineTo(incoming);pen.qCurveTo(control,outgoing)
        pen.closePath()


def draw_straight_letter(pen,c,x,w,stem,rail,mid_fraction=.83):
    """Source-proportioned rail constructions, without raster corner bowing."""
    if c in 'Il':points=[(x,0),(x+stem,0),(x+stem,750),(x,750)]
    elif c=='i':
        for low,high in [(0,500),(650,750)]:
            pen.moveTo((x,low));pen.lineTo((x+stem,low));pen.lineTo((x+stem,high));pen.lineTo((x,high));pen.closePath()
        return
    elif c=='L':points=[(x,0),(x+w,0),(x+w,rail),(x+stem,rail),(x+stem,750),(x,750)]
    elif c=='T':
        left=x+(w-stem)/2
        points=[(left,0),(left+stem,0),(left+stem,750-rail),(x+w,750-rail),(x+w,750),(x,750),(x,750-rail),(left,750-rail)]
    elif c=='H':
        low=(750-rail)/2;high=low+rail
        points=[(x,0),(x+stem,0),(x+stem,low),(x+w-stem,low),(x+w-stem,0),(x+w,0),(x+w,750),(x+w-stem,750),(x+w-stem,high),(x+stem,high),(x+stem,750),(x,750)]
    elif c in 'EF':
        points=[(x,0),(x+stem,0)] if c=='F' else [(x,0),(x+w,0),(x+w,rail),(x+stem,rail)]
        low=(750-rail)/2
        points += [(x+stem,low),(x+w*mid_fraction,low),(x+w*mid_fraction,low+rail),(x+stem,low+rail),(x+stem,750-rail),(x+w,750-rail),(x+w,750),(x,750)]
    else:raise ValueError(c)
    pen.moveTo(points[0])
    for point in points[1:]:pen.lineTo(point)
    pen.closePath()


def aligned_vertical_bounds(c):
    """Common baseline, cap and x-height; retain round overshoots/descenders."""
    if c.isascii() and c.isupper():return (-8,758) if c in 'OCGQS' else (0,750)
    if c in '0123456789':return (0,750)
    if c in 'bdfhikl':return (-6,750) if c in 'bd' else (0,750)
    if c=='j':return (-150,750)
    if c=='t':return (0,667)
    if c in 'gpqy':return (-125,500)
    if c in 'aceos':return (-6,506)
    if c in 'mnruvwxz':return (0,500)
    return None


def draw_shoulder_letter(pen,c,x,w,stem):
    """Regularize the sampled h/m/n shoulders around straight source stems."""
    count=2 if c=='m' else 1
    step=(w-stem)/count
    # One closed contour; shoulders are cubic arcs, stems stay parallel.
    pen.moveTo((x,0));pen.lineTo((x+stem,0))
    for i in range(count):
        left=x+i*step;right=left+step
        pen.lineTo((left+stem,300))
        pen.curveTo((left+stem,410),(right,475),(right,340))
        pen.lineTo((right,0));pen.lineTo((right+stem,0))
        if i<count-1:pen.lineTo((right+stem,300))
    pen.lineTo((x+w,340))
    for i in reversed(range(count)):
        left=x+i*step;right=left+step
        pen.curveTo((right+stem,505),(left+stem+step*.35,560),(left+stem,440))
        if i:pen.lineTo((left+stem,340))
    pen.lineTo((x+stem,750 if c=='h' else 500));pen.lineTo((x,750 if c=='h' else 500));pen.closePath()


def draw_label_letter(pen, c, x, width):
    """Keep the source's flat terminals and rails where curve fitting rounds them."""
    def point(position):
        u, y = position
        return (x + (1 - u if c == 'd' else u) * width, y)

    def move(u, y):
        pen.moveTo(point((u, y)))

    def line(u, y):
        pen.lineTo(point((u, y)))

    def cubic(a, b, end):
        pen.curveTo(point(a), point(b), point(end))

    if c == 'M':
        move(0, 0)
        for u, y in [(.22, 0), (.22, 531), (.44, 0), (.56, 0),
                     (.78, 531), (.78, 0), (1, 0), (1, 750),
                     (.70, 750), (.50, 192), (.30, 750), (0, 750)]:
            line(u, y)
    elif c == 't':
        move(.21, 162)
        line(.21, 421)
        line(0, 421)
        line(0, 500)
        line(.21, 500)
        line(.21, 667)
        line(.60, 667)
        line(.60, 500)
        line(1, 500)
        line(1, 421)
        line(.60, 421)
        line(.60, 168)
        cubic((.60, 103), (.68, 80), (.86, 80))
        line(1, 80)
        line(1, 0)
        line(.72, 0)
        cubic((.36, 0), (.21, 58), (.21, 162))
    elif c == 'f':
        move(.27, 0)
        line(.27, 411)
        line(0, 411)
        line(0, 500)
        line(.27, 500)
        line(.27, 547)
        cubic((.27, 680), (.54, 750), (.87, 750))
        line(1, 750)
        line(1, 643)
        line(.88, 643)
        cubic((.73, 643), (.65, 602), (.65, 544))
        line(.65, 500)
        line(1, 500)
        line(1, 411)
        line(.65, 411)
        line(.65, 0)
    elif c in 'bd':
        move(0, 0)
        line(0, 750)
        line(.30, 750)
        line(.30, 447)
        cubic((.37, 484), (.49, 506), (.61, 506))
        cubic((.86, 506), (1, 414), (1, 252))
        cubic((1, 88), (.86, -6), (.61, -6))
        cubic((.48, -6), (.38, 17), (.30, 59))
        line(.30, 0)
        pen.closePath()
        move(.30, 250)
        cubic((.30, 155), (.38, 87), (.51, 87))
        cubic((.64, 87), (.72, 155), (.72, 250))
        cubic((.72, 345), (.64, 415), (.51, 415))
        cubic((.38, 415), (.30, 345), (.30, 250))
    elif c == 'e':
        move(1, 225)
        line(.29, 225)
        cubic((.30, 137), (.41, 80), (.56, 80))
        cubic((.68, 80), (.76, 115), (.78, 161))
        line(.99, 161)
        cubic((.97, 57), (.80, -6), (.53, -6))
        cubic((.18, -6), (0, 93), (0, 245))
        cubic((0, 412), (.22, 506), (.54, 506))
        cubic((.86, 506), (1, 392), (1, 256))
        pen.closePath()
        move(.29, 314)
        line(.72, 314)
        cubic((.71, 379), (.64, 424), (.52, 424))
        cubic((.40, 424), (.32, 379), (.29, 314))
    else:
        raise ValueError(c)
    pen.closePath()
