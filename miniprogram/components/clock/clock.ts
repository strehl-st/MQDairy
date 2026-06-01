// components/clock/clock.ts
Component({

    properties: {
        durationTime: {
            type: Number,
        },
        // 牙套系列是否开始
        ifStartWear:{
            type: Boolean,
        },
        // 每日佩戴开始与停止
        ifWear:{
            type: Boolean,
        }
    },
    data: {
        wearTime: ''
    },
    lifetimes: {
        attached:function() {
            if(this.properties.ifStartWear == false) {
                this.setData({
                    wearTime:parseInt(String(this.properties.durationTime/60)) + 'hr'
                })
            } else {
                this.setData({
                    wearTime:parseInt(String(this.properties.durationTime/60)) + ':' + (this.properties.durationTime % 60>=10?this.properties.durationTime % 60:'0'+this.properties.durationTime % 60)
                })
            }
            wx.createSelectorQuery().in(this)
                .select('#clockCanvas')
                .fields({ node: true, size: true })
                .exec((res)=>{
                    const canvas = res[0].node
                    const ctx = canvas.getContext('2d')
                    const dpr = wx.getSystemInfoSync().pixelRatio
                    canvas.width = res[0].width * dpr
                    canvas.height = res[0].height * dpr
                    ctx.scale(dpr, dpr)
                    ctx.strokeStyle = '#6C9DFC'
                    ctx.fillStyle = '#6C9DFC'
                    ctx.beginPath()
                    // arc(圆心x轴，圆心y轴，半径单位像素，起始角度弧度制从x轴正方向开始，结束角度弧度制，true表示逆时针绘制)
                    ctx.arc(canvas.width/dpr/2, canvas.height/dpr/2, 95, -1/2*Math.PI, 7/6 * Math.PI)
                    ctx.arc(canvas.width/dpr/2, canvas.height/dpr/2, 133, 7/6 * Math.PI, -1/2*Math.PI, true)
                    ctx.closePath()
                    ctx.fill()
                    ctx.stroke()
                    // 头尾蓝圆
                    ctx.beginPath()
                    ctx.moveTo(canvas.width/dpr/2, canvas.height/dpr/2 - 114)
                    ctx.arc(canvas.width/dpr/2, canvas.height/dpr/2 - 114, 19, 0, Math.PI * 2, true)
                    let x = Math.sin((7/6+1/2) * Math.PI)*114
                    let y = Math.cos((7/6+1/2) * Math.PI)*114
                    ctx.moveTo(canvas.width/dpr/2 + x, canvas.height/dpr/2 - y)
                    ctx.arc(canvas.width/dpr/2 + x, canvas.height/dpr/2 - y, 19, 0, Math.PI * 2, true)
                    ctx.fill()
                    // 头尾灰圆
                    ctx.fillStyle = 'rgba(234, 231, 231, 0.3)'
                    ctx.beginPath()
                    ctx.moveTo(canvas.width/dpr/2, canvas.height/dpr/2 - 114)
                    ctx.arc(canvas.width/dpr/2, canvas.height/dpr/2 - 114, 15, 0, Math.PI * 2, true)
                    ctx.moveTo(canvas.width/dpr/2 + x, canvas.height/dpr/2 - y)
                    ctx.arc(canvas.width/dpr/2 + x, canvas.height/dpr/2 - y, 15, 0, Math.PI * 2, true)
                    ctx.fill()
                    // 头尾图片
                    const img1 = canvas.createImage()
                    img1.src = '../../static/firstCircle.png'
                    img1.onload = () =>{
                        ctx.drawImage(img1, canvas.width/dpr/2 - 9, canvas.height/dpr/2 - 125, 20, 20);
                    }
                    const img2 = canvas.createImage()
                    img2.src = '../../static/lastCircle.png'
                    img2.onload = () =>{
                        ctx.drawImage(img2, canvas.width/dpr/2 + x - 10, canvas.height/dpr/2 - y - 10, 20, 20);
                    }
                    
                    // setTimeout(function(){
                    //     ctx.clearRect(0,0,canvas.width,canvas.height)
                    // },5000)
                })
                
            }
    },
    methods: {
        circleChange: function () {
            
        },
        timeInterval: function () {
            // var that = this;
            // if(this.properties.ifStartWear == true)
            // var i = setInterval(function() {
            //     that.setData({

            //     })
            // })
        }


    },
})
