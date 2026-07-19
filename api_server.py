# 简化的 Fay 数字人 API 服务
# 提供：对话生成 + 语音合成

from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import base64
import edge_tts
import asyncio
import os

app = Flask(__name__)
CORS(app, supports_credentials=True)

# 知识库（预设回答）
KNOWLEDGE_BASE = {
    "default": [
        
    ],
    "gufo": {
       
    },
    "diaoxiang": {
        
    }
}

# 简单的关键词匹配回答
def get_answer(question, model_id="gufo"):
    question = question.lower()
    
    # 获取当前文物信息
    artifact = KNOWLEDGE_BASE.get(model_id, KNOWLEDGE_BASE["gufo"])
    
    if any(kw in question for kw in ["名字", "名称", "叫什么", "是什么"]):
        return f"这是{artifact['name']}。{artifact['intro']}"
    elif any(kw in question for kw in ["历史", "年代", "多久", "什么时候"]):
        return artifact["history"]
    elif any(kw in question for kw in ["工艺", "制作", "怎么做", "材料"]):
        return artifact["craft"]
    elif any(kw in question for kw in ["介绍", "讲解", "说说", "讲讲"]):
        return artifact["intro"]
    else:
        # 默认回答
        import random
        return random.choice(KNOWLEDGE_BASE["default"])

# 语音合成
async def text_to_speech(text, voice="zh-CN-XiaoxiaoNeural"):
    """使用 Edge TTS 合成语音"""
    output_file = "temp_audio.mp3"
    communicate = edge_tts.Communicate(text, voice)
    await communicate.save(output_file)
    
    # 读取音频文件并转为 base64
    with open(output_file, "rb") as f:
        audio_data = f.read()
    
    # 清理临时文件
    if os.path.exists(output_file):
        os.remove(output_file)
    
    return base64.b64encode(audio_data).decode('utf-8')

@app.route('/api/chat', methods=['POST'])
def chat():
    """对话接口"""
    data = request.json
    question = data.get('text', '')
    model_id = data.get('model', 'gufo')
    
    # 获取回答
    answer = get_answer(question, model_id)
    
    return jsonify({
        'text': answer,
        'model': model_id
    })

@app.route('/api/chat-with-voice', methods=['POST'])
def chat_with_voice():
    """对话 + 语音合成接口"""
    data = request.json
    question = data.get('text', '')
    model_id = data.get('model', 'gufo')
    voice = data.get('voice', 'zh-CN-XiaoxiaoNeural')
    
    # 获取回答
    answer = get_answer(question, model_id)
    
    # 合成语音
    try:
        audio_base64 = asyncio.run(text_to_speech(answer, voice))
        return jsonify({
            'text': answer,
            'audio': audio_base64,
            'model': model_id
        })
    except Exception as e:
        return jsonify({
            'text': answer,
            'error': str(e),
            'model': model_id
        })

@app.route('/api/artifact-info', methods=['GET'])
def get_artifact_info():
    """获取文物信息"""
    model_id = request.args.get('model', 'gufo')
    artifact = KNOWLEDGE_BASE.get(model_id, KNOWLEDGE_BASE["gufo"])
    return jsonify(artifact)

@app.route('/api/models', methods=['GET'])
def get_models():
    """获取可用模型列表"""
    return jsonify({
        'models': [
            {'id': 'gufo', 'name': '古佛雕像', 'location': '北京'},
            {'id': 'diaoxiang', 'name': '雕香木盒', 'location': '上海'}
        ]
    })

if __name__ == '__main__':
    print("启动数字人 API 服务...")
    print("接口地址：http://localhost:5001")
    app.run(host='0.0.0.0', port=5001, debug=True)
