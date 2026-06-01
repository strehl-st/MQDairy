// components/modal/modal.ts
Component({
    /**
     * 组件的属性列表
     */
    properties: {
        title: {
            type: String,
            value: ''
        },
        visible: {
            type: Boolean,
            value: false
        }
    },

    /**
     * 组件的初始数据
     */
    data: {

    },

    /**
     * 组件的方法列表
     */
    methods: {
        onCancel() {
            this.triggerEvent('cancel');
        },
        onConfirm() {
            this.triggerEvent('confirm');
        }
    }
})
