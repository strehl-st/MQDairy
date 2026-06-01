// pages/stats/stats.ts
Page({
    data: {
        wearTime:[
            {index: 1, time: 290},
            {index: 2, time: 290},
            {index: 3, time: 290},
            {index: 4, time: 290},
            {index: 5, time: 290},
            {index: 6, time: 290},
            {index: 7, time: 290},
            {index: 8, time: 290},
        ],
        buttonColor1: '#F2F3FF',
        buttonColor2: '#F3F3F3',
        buttonColor3: '#F3F3F3',
    },
    onLoad() {

    },
    onShow() {

    },
    buttonChange:function(e: any){
        switch(e.currentTarget.dataset['num']){
            case '1':
                this.setData({
                    buttonColor1: '#F2F3FF',
                    buttonColor2: '#F3F3F3',
                    buttonColor3: '#F3F3F3',
                })
                break;
            case '2':
                this.setData({
                    buttonColor1: '#F3F3F3',
                    buttonColor2: '#F2F3FF',
                    buttonColor3: '#F3F3F3',
                })
                break;
            case '3':
                this.setData({
                    buttonColor1: '#F3F3F3',
                    buttonColor2: '#F3F3F3',
                    buttonColor3: '#F2F3FF',
                })
                break;
        }
    }
})