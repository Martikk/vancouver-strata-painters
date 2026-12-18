"""Run from repo root with Python 3.11 + bpy 4.2.0."""
import bpy as b, os, random
from math import pi,sin,cos
from mathutils import Vector
random.seed(12)
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=int(os.getenv('SPP','5'))
if os.getenv('METAL'):
    pref=b.context.preferences.addons['cycles'].preferences
    pref.compute_device_type='METAL'
    pref.get_devices()
    for d in pref.devices: d.use=d.type=='METAL'
    s.cycles.device='GPU'
s.cycles.max_bounces=3
s.cycles.use_denoising=True
s.render.use_persistent_data=True
s.render.resolution_x=int(os.getenv('WIDTH','900'))
s.render.resolution_y=s.render.resolution_x*2//3
s.render.resolution_percentage=100
s.render.fps=12
s.frame_end=288
s.view_settings.look='AgX - Medium High Contrast'
s.world=b.data.worlds.new('Pacific sky')
s.world.use_nodes=True
sky=s.world.node_tree.nodes['Background'].inputs[1]
def anim(a,k,v,f):
    setattr(a,k,v)
    a.keyframe_insert(data_path=k,frame=f)
def lightcurve(a,k,x,y):
    anim(a,k,x,235)
    anim(a,k,y,284)
lightcurve(sky,'default_value',.56,.065)
def mat(n,c,grain=0,metal=0):
    m=b.data.materials.new(n)
    m.use_nodes=True
    t=m.node_tree
    shader=t.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value=(*c,1)
    shader.inputs['Metallic'].default_value=metal
    shader.inputs['Roughness'].default_value=.38 if metal else .69
    if grain:
        noise=t.nodes.new('ShaderNodeTexNoise')
        noise.inputs['Scale'].default_value=abs(grain)
        noise.inputs['Detail'].default_value=3
        bump=t.nodes.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value=.45
        bump.inputs['Distance'].default_value=.002
        t.links.new(noise.outputs[0],bump.inputs['Height'])
        t.links.new(bump.outputs[0],shader.inputs['Normal'])
        ramp=t.nodes.new('ShaderNodeValToRGB')
        for e,v in zip(ramp.color_ramp.elements,[.34,1.52]):
            e.color=(*(x*v for x in c),1)
        t.links.new(noise.outputs[0],ramp.inputs[0])
        t.links.new(ramp.outputs[0],shader.inputs[0])
    return m
def put(n,m):
    o=b.context.object
    o.name=n
    o.data.materials.append(m)
    return o
def box(n,p,d,m,r=.003):
    b.ops.mesh.primitive_cube_add(size=1,location=p)
    o=put(n,m)
    o.dimensions=d
    b.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if r:
        a=o.modifiers.new('Rolled edges','BEVEL')
        a.width=r
        a.segments=6 if r>.02 else 2
        a.harden_normals=True
        o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return o
def rod(n,p,q,r,m):
    p,q=Vector(p),Vector(q)
    b.ops.mesh.primitive_cylinder_add(vertices=48,radius=r,depth=(p-q).length,location=(p+q)/2)
    o=put(n,m)
    o.rotation_euler=(q-p).to_track_quat('Z','Y').to_euler()
    for face in o.data.polygons: face.use_smooth=len(face.vertices)==4
    return o
def lamp(n,p,q,w,c,size,kind='AREA'):
    b.ops.object.light_add(type=kind,location=p)
    o=b.context.object
    o.name=n
    o.rotation_euler=(Vector(q)-Vector(p)).to_track_quat('-Z','Y').to_euler()
    o.data.color=c
    if kind=='AREA': o.data.shape='DISK';o.data.size=size
    if kind=='SUN': o.data.angle=size
    lightcurve(o.data,'energy',*w)
    return o
ivory=mat('Porcelain',(.82,.76,.65))
black=mat('Bronzed steel',(.025,.019,.015),0,.6)
gold=mat('Brushed brass',(.56,.32,.105),0,.73)
oak=mat('Smoked walnut',(.19,.076,.033),8)
linen=mat('Oat boucle',(.72,.59,.43),155)
green=mat('Salal velvet',(.13,.17,.092),105)
sage=mat('Inlet sage',(.34,.37,.23))
base=mat('Limewash',(.68,.57,.46))
box('Rear plaster',(.75,.065,1.38),(6.3,.13,2.76),base)
box('Ceiling slab',(.75,-3,2.81),(6.3,6,.1),base)
box('Return',(3.85,-3,1.38),(.12,6,2.76),sage)
box('Fourth wall',(.75,-6,1.38),(6.3,.1,2.76),ivory)
box('Skirting',(.75,-.025,.056),(6.3,.048,.112),ivory)
for i in range(34):
    v=random.uniform(.72,1.2)
    box('Oak plank',(.75,-.09-i*.18,-.025),(6.3,.179,.05),mat('Honey oak',(.42*v,.21*v,.092*v),5),.001)
for i in range(6): box('Mullion',(-2.35,-1.2*i,1.38),(.095,.062,2.76),black)
for z in [.04,2.72]: box('Glazing channel',(-2.35,-3,z),(.095,6,.08),black)
box('Door',(2.8,-.046,1.09),(.96,.10,2.18),ivory)
for x in [2.29,3.31]:box('Door casing',(x,-.074,1.09),(.075,.095,2.18),ivory)
box('Lintel',(2.8,-.074,2.213),(1.095,.095,.075),ivory)
rod('Rose',(2.41,-.1,.96),(2.41,-.16,.96),.032,gold)
rod('Lever',(2.41,-.16,.96),(2.57,-.16,.96),.012,black)
lamp('Sun',(-6,-3,4),(0,0,1),(4.4,0),(1,.78,.52),.055,'SUN')
lamp('Window',(-2.5,-2,1.65),(0,0,1),(190,12),(.82,.91,1),3)
lamp('Bounce',(0,-4.4,2.5),(0,0,1),(110,18),(1,.78,.55),3)
for x in [-1.3,1.65]:
    rod('Recess',(x,-1.37,2.74),(x,-1.37,2.76),.066,ivory)
    lamp('Downlight',(x,-1.37,2.715),(x,-.24,0),(0,43),(1,.54,.23),.1)
# Coastal backdrop, invisible to illumination rays
b.ops.mesh.primitive_plane_add(size=2,location=(-9,8,1.45),rotation=(pi/2,0,.66))
m=mat('Inlet',(1,1,1))
o=put('Mountain view',m)
o.scale=(14,8,1)
o.visible_shadow=False
o.visible_diffuse=False
t=m.node_tree
tex=t.nodes.new('ShaderNodeTexImage')
tex.image=b.data.images.load(os.path.abspath('scripts/room/inlet.webp'))
tex.image.pack()
em=t.nodes.new('ShaderNodeEmission')
t.links.new(tex.outputs[0],em.inputs[0])
lightcurve(em.inputs[1],'default_value',2.4,.13)
t.links.new(em.outputs[0],t.nodes['Material Output'].inputs[0])
def group(n,start,end):
    b.ops.object.empty_add(location=(0,0,0))
    o=b.context.object
    o.name=n
    anim(o,'location',(0,0,-1.45),start)
    anim(o,'location',(0,0,0),end)
    o.location=(0,0,0)
    return o
sofa=group('Sectional',206,224)
def seat(p,d,m=linen,r=.09):
    o=box('Upholstery',p,d,m,r)
    o.parent=sofa
    return o
seat((0,-.64,.17),(3.27,1,.24),linen,.055)
seat((-1,-1.42,.17),(1.12,.72,.24),linen,.055)
for x in [-1.52,1.52]:seat((x,-.7,.43),(.29,1.13,.58))
for x in [-.91,0,.91]:
    seat((x,-.39,.63),(.91,.43,.65)).rotation_euler.x=-.13
    seat((x,-1.11 if x<0 else -.92,.362),(.91,1.3 if x<0 else .86,.235))
for x,z,m in [(-1.13,.76,green),(-.76,.74,linen),(1.08,.73,green)]:
    o=seat((x,-.79,z),(.51,.245,.53),m,.119)
    o.rotation_euler=(-.24,random.uniform(-.35,.35),-.22*x)
rug=box('Wool rug',(.04,-1.88,.011),(3.87,2.32,.022),mat('Flax',(.52,.396,.26),225))
anim(rug,'location',(.04,-1.88,-.025),204)
anim(rug,'location',(.04,-1.88,.011),210)
table=group('Coffee table',219,235)
for z,r,h in [(.027,.38,.33),(.357,.647,.065)]:
    rod('Turned walnut',(.37,-2,z),(.37,-2,z+h),r,oak).parent=table
for i in range(3):
    book=box('Monograph',(.57,-2,.44+.033*i),(.32,.24,.03),[ivory,green,ivory][i])
    book.rotation_euler.z=.15*i
    book.parent=table
b.ops.mesh.primitive_uv_sphere_add(location=(.13,-2,.475))
o=put('Stoneware',ivory)
o.scale=(.16,.16,.059)
o.parent=table
lampstand=group('Paper lantern',212,230)
rod('Side table',(-1.972,-.74,0),(-1.972,-.74,.534),.257,oak).parent=lampstand
rod('Stem',(-1.972,-.74,.53),(-1.972,-.74,.86),.015,gold).parent=lampstand
paper=mat('Washi',(.94,.72,.42))
ps=paper.node_tree.nodes.get('Principled BSDF')
ps.inputs['Emission Color'].default_value=(1,.55,.21,1)
lightcurve(ps.inputs['Emission Strength'],'default_value',.36,5)
b.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,location=(-1.972,-.74,.92))
o=put('Lantern',paper)
o.parent=lampstand
o.scale=(.218,.218,.19)
o.visible_shadow=False
for i in range(-8,9):
    b.ops.mesh.primitive_torus_add(major_segments=32,minor_segments=6,major_radius=.218*(1-(i/9)**2)**.5,minor_radius=.0016,location=(-1.972,-.74,.92+i*.19/9))
    put('Bamboo',oak).parent=lampstand
lamp('Lamplight',(-1.97,-.74,.92),(0,0,0),(0,38),(1,.45,.16),0,'POINT').parent=lampstand
b.ops.object.camera_add()
cam=s.camera=b.context.object
cam.data.lens=27
for f,x,y,z,u,v in [(1,-.79,-4.54,1.34,.22,1.86),(66,-.27,-4.94,1.48,.08,1.61),(166,.68,-5.18,1.31,.02,1.29),(220,.91,-5.49,1.14,0,1.21),(288,.27,-4.82,1.01,-.11,1.15)]:
    anim(cam,'location',(x,y,z),f)
    anim(cam,'rotation_euler',(Vector((u,-.2,v))-cam.location).to_track_quat('-Z','Y').to_euler(),f)
# PAINT
# Thin paint layers grow from alternate ends of each pass.
b.ops.object.empty_add()
tool=b.context.object
tool.name='Roller assembly'
def part(a,c,r,m):
    o=rod('Roller',a,c,r,m)
    o.parent=tool
    return o
sleeve=part((-.216,0,0),(.216,0,0),.049,linen)
part((-.224,0,0),(.246,0,0),.011,black)
part((.24,0,0),(.24,-.06,-.13),.008,gold)
part((.24,-.06,-.13),(0,-.09,-.18),.008,gold)
part((0,-.09,-.18),(.016,-.26,-.5),.023,black)
part((.016,-.26,-.5),(.16,-1.9,-3.58),.016,gold)
for ceiling in (True,False):
    lanes=14 if ceiling else 11
    for j in range(lanes):
        x=-2.3+.21+.42*((lanes-1-j) if ceiling else j)
        first=(1+5*j) if ceiling else (73+11*j)
        last=first+(4 if ceiling else 9)
        start,stop=(.075,2.88) if ceiling else (2.68,.18)
        if j%2: start,stop=stop,start
        strip=box('Ceiling coat' if ceiling else 'Wall coat',(0,0,0),(.4201,.001 if not ceiling else 1,1 if not ceiling else .001),ivory if ceiling else sage,0)
        for f,a in [(first,start),(last,stop)]:
            mid=(start+a)*.5
            k=max(.0001,abs(a-start))
            anim(strip,'location',(x,-mid,2.757) if ceiling else (x,-.003,mid),f)
            anim(strip,'scale',(1,k,1) if ceiling else (1,1,k),f)
            anim(tool,'location',(x,-a,2.707) if ceiling else (x,-.053,a),f)
            anim(tool,'rotation_euler',((.21 if ceiling else -.52*(2.68-a)/2.5),0,0),f)
            anim(sleeve,'rotation_euler',(0,pi/2,0),f)
anim(tool,'location',(2.11,-.5,-.43),202)
box('Door surround',(3.04,-.002,1.38),(1.44,.003,2.76),sage,0)
for z,h in [(.146,.068),(2.719,.079)]:
    box('Cut in',(0,-.002,z),(4.65,.003,h),sage,0)
box('Ceiling border',(.55,-.037,2.758),(5.8,.075,.002),ivory,0)
box('Ceiling return',(.55,-4.44,2.758),(5.8,3.12,.002),ivory,0)
for o in b.data.objects:
    if o.animation_data and o.name.startswith(('Roller','Ceiling coat','Wall coat')):
        for curve in o.animation_data.action.fcurves:
            for key in curve.keyframe_points: key.interpolation='LINEAR'
for name,f in [('Ceiling',1),('Wall',73),('Inspection',196),('Furniture',206),('Dusk',236)]:
    s.timeline_markers.new(name,frame=f)
s.frame_set(236)
s.render.filepath='//frames/coast'
# Triplanar metre-scale scans, tinted to match the room palette.
def scanned(m,asset,scale):
    t=m.node_tree
    shader=t.nodes.get('Principled BSDF')
    coord=t.nodes.new('ShaderNodeTexCoord')
    mapping=t.nodes.new('ShaderNodeMapping')
    mapping.inputs['Scale'].default_value=scale
    t.links.new(coord.outputs['Object'],mapping.inputs[0])
    def texture(kind):
        node=t.nodes.new('ShaderNodeTexImage')
        path=os.path.abspath('scripts/room/materials/'+asset+'_'+kind+'.jpg')
        node.image=b.data.images.load(path,check_existing=True)
        if not node.image.packed_file:node.image.pack()
        if kind!='Diffuse':node.image.colorspace_settings.name='Non-Color'
        node.projection='BOX'
        node.projection_blend=.26
        t.links.new(mapping.outputs[0],node.inputs[0])
        return node.outputs[0]
    ramp=t.nodes.new('ShaderNodeValToRGB')
    c=shader.inputs[0].default_value
    wood=asset=='wood_table_001'
    for e,f in zip(ramp.color_ramp.elements,[.31,2.25] if wood else [.12,1.94]):
        e.color=(*(min(x*f,1) for x in c[:3]),1)
    ramp.color_ramp.elements[1].position=.057 if wood else .55
    t.links.new(texture('Diffuse'),ramp.inputs[0])
    t.links.new(ramp.outputs[0],shader.inputs[0])
    t.links.new(texture('Rough'),shader.inputs['Roughness'])
    normal=t.nodes.new('ShaderNodeNormalMap')
    normal.inputs['Strength'].default_value=.43
    t.links.new(texture('nor_gl'),normal.inputs['Color'])
    t.links.new(normal.outputs[0],shader.inputs['Normal'])
for m in [linen,green,b.data.materials['Flax']]:
    scanned(m,'rough_linen',(.68,.68,.68) if m==linen else (.45,.45,.45))
scanned(oak,'wood_table_001',(1.2,.86,1.2))
for m in b.data.materials:
    if m.name.startswith('Honey oak'):scanned(m,'wood_table_001',(.42,.95,.5))
if os.getenv('SAVE'):
    b.ops.wm.save_as_mainfile(filepath=os.path.abspath(os.environ['SAVE']),compress=True)
# Export indexed meshes plus sampled world transforms for the native WebGL viewer.
if os.getenv('EXPORT'):
    import numpy as np
    objects=[cam]+[o for o in s.objects if o.type=='MESH' and o.name!='Mountain view']
    frames=[]
    for f in range(1,289):
        s.frame_set(f)
        frames.append([list(o.matrix_world.transposed()) for o in objects])
    frames=np.asarray(frames,dtype='<f4')
    dg=b.context.evaluated_depsgraph_get()
    with open('public/coast.bin','wb') as out:
        def floats(a): out.write(np.asarray(a,dtype='<f4').tobytes())
        floats([len(objects)-1])
        floats(frames[:,0])
        for i,o in enumerate(objects[1:],1):
            mesh=o.evaluated_get(dg).data
            mesh.calc_loop_triangles()
            indices={}
            triangles=[]
            normals=mesh.corner_normals
            for tri in mesh.loop_triangles:
                for l in tri.loops:
                    p=tuple(mesh.vertices[mesh.loops[l].vertex_index].co)+tuple(normals[l].vector)
                    triangles.append(indices.setdefault(p,len(indices)))
            m=o.data.materials[0]
            c=m.node_tree.nodes.get('Principled BSDF').inputs[0].default_value
            tag=next((j for j,n in enumerate(['Oak plank','Wool','Upholstery','Lantern','Turned','Side table','Roller','Recess'],1) if o.name.startswith(n)),0)
            start=next((j for j in range(287) if not np.array_equal(frames[j,i],frames[j+1,i])),0)
            end=next((j for j in range(287,0,-1) if not np.array_equal(frames[j,i],frames[j-1,i])),0)
            floats([len(indices),len(triangles),*c[:3],tag,start,end])
            floats(frames[start:end+1,i])
            floats(list(indices))
            out.write(np.asarray(triangles,dtype='<u4').tobytes())
s.frame_set(236)
s.render.image_settings.file_format='JPEG'
s.render.image_settings.quality=96
for f in map(int,os.getenv('FRAMES','236 285 90').split()):
    s.frame_set(f)
    s.render.filepath='/tmp/coast%03d.jpg'%f
    b.ops.render.render(write_still=True)

# Fixed capture for reprojection onto the moving 3D model.
if os.getenv('CAPTURE'):
    s.frame_set(235)
    pose=cam.matrix_world.copy()
    cam.animation_data_clear()
    cam.matrix_world=pose
    for f,title in [(235,'day'),(288,'dusk'),(202,'empty')]:
        s.frame_set(f)
        cam.data.lens=18 if f==202 else 22
        s.render.filepath=os.path.abspath('public/img/cycles-'+title+'.jpg')
        b.ops.render.render(write_still=True)
